import { Webhooks } from '@dodopayments/nextjs'
import { NextRequest, NextResponse } from 'next/server'
import { createLicenseKey, findKeyByOrder, notifyNewSale, revokeByOrder, sendLicenseEmail } from '@/lib/license'
import { MACHINE_ID_PATTERN } from '@/lib/checkout'
import { PLANS, planForProduct, type PlanId } from '@/lib/plans'
import { supabaseAdmin } from '@/lib/supabase'

const webhookKey = process.env.DODO_PAYMENTS_WEBHOOK_KEY

// SECURITY: no fallback secret here. A fallback like `|| 'placeholder'`
// would be a real vulnerability once this source is public on GitHub —
// anyone could read the fallback string, sign a forged `payment.succeeded`
// body with it, and get a free license key with no payment at all. If the
// real secret isn't configured, every request is rejected outright instead.
const handler = webhookKey
  ? Webhooks({
      webhookKey,

      // Runs before any specific handler below (the SDK awaits it first) —
      // an error here would silently block real payment processing, so this
      // is wrapped so it can NEVER throw. Purely for the admin panel's
      // "last webhook received" health indicator.
      onPayload: async (payload) => {
        try {
          const data = payload.data as { payment_id?: string }
          const { error } = await supabaseAdmin
            .from('webhook_events')
            .insert([{ event_type: payload.type, payment_id: data?.payment_id ?? null }])
          // Table not created yet (migration pending), or any other hiccup —
          // logged only, never rethrown.
          if (error) console.error('webhook_events insert failed (non-fatal):', error.message)
        } catch (error) {
          console.error('webhook_events insert failed (non-fatal):', error instanceof Error ? error.message : error)
        }
      },

      onPaymentSucceeded: async (payload) => {
        const data = payload.data
        const orderId = data.payment_id
        const email = data.customer?.email
        if (!email) throw new Error(`Payment ${orderId} has no customer email`)

        // Only our own products mint a key (guards against other products on
        // the same Dodo account). Family keys activate on up to 5 Macs.
        const proProduct = process.env.DODO_PRODUCT_ID_PRO
        const cart = data.product_cart ?? []
        const plans = cart.map((item) => planForProduct(item.product_id)).filter((p): p is PlanId => p !== null)
        if (proProduct && cart.length > 0 && plans.length === 0) {
          console.log(`Payment ${orderId} is not for a MacDiskCleaner product — ignoring`)
          return
        }
        const plan: PlanId = plans.includes('family') ? 'family' : 'pro'
        // Every checkout this site creates sends a product_cart, so an empty
        // one is unexpected. Still mint (never risk a paying customer going
        // without a key), but make it visible in the logs so it gets checked.
        if (proProduct && cart.length === 0) {
          console.warn(`Payment ${orderId} has no product_cart — minting a Pro key anyway; verify it in Dodo`)
        }

        // Idempotency: providers retry deliveries, and a captured payload could
        // be replayed. A retry never mints a second key — but it does re-send the
        // email, because the usual reason for a retry is that the first attempt
        // created the key and then failed to send the email.
        const existing = await findKeyByOrder(orderId)
        if (existing) {
          console.log(`Order ${orderId} already has a key — re-sending email only`)
          if (!existing.is_revoked) await sendLicenseEmail({ to: existing.customer_email ?? email, licenseKey: existing.key, macs: existing.max_activations ?? 1 })
          return
        }

        const rawMachineId = data.metadata?.machine_id
        const claimMachineId =
          typeof rawMachineId === 'string' && MACHINE_ID_PATTERN.test(rawMachineId) ? rawMachineId : null

        const { key, created } = await createLicenseKey({
          tier: 'pro',
          maxActivations: PLANS[plan].macs,
          customerEmail: email,
          customerName: data.customer?.name,
          paymentProvider: 'dodo',
          orderId,
          claimMachineId,
          // Real amounts for the admin panel's revenue figures (smallest
          // currency unit, e.g. cents/paise). settlement_* is what actually
          // lands in the Dodo balance, so INR and USD sales add up correctly.
          payment: {
            amountMinor: data.total_amount,
            currency: data.currency,
            settlementAmountMinor: data.settlement_amount,
            settlementCurrency: data.settlement_currency,
          },
        })

        // If this throws, the delivery fails and is retried; the retry above
        // finds the key and sends only the email.
        // Owner email first: if the customer email below fails, the retry
        // takes the "existing key" path above and doesn't notify twice.
        if (created) await notifyNewSale({ plan, amountMinor: data.total_amount, currency: data.currency, customerEmail: email, orderId })
        if (created) await sendLicenseEmail({ to: email, licenseKey: key, macs: PLANS[plan].macs })
      },

      // A refunded or charged-back payment must stop unlocking Pro.
      onRefundSucceeded: async (payload) => {
        if (payload.data.is_partial) return
        await revokeByOrder(payload.data.payment_id, 'full refund')
      },
      onDisputeOpened: async (payload) => {
        await revokeByOrder(payload.data.payment_id, 'dispute opened')
      },
      onDisputeLost: async (payload) => {
        await revokeByOrder(payload.data.payment_id, 'dispute lost')
      },
    })
  : null

export async function POST(request: NextRequest) {
  if (!handler) {
    console.error('DODO_PAYMENTS_WEBHOOK_KEY is not set — rejecting webhook request')
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 })
  }
  return handler(request)
}
