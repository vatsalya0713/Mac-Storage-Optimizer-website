import { licenseEmail } from './licenseEmailTemplate'
import { randomInt } from 'node:crypto'
import { Resend } from 'resend'
import { supabaseAdmin } from './supabase'

// One key = one Mac. A key can be moved by deactivating it on the old Mac.
export const MAX_ACTIVATIONS = 1

// Unambiguous alphabet (no 0/O, 1/I/L) so keys are easy to read and type.
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'

// MSO-XXXX-XXXX-XXXX from a cryptographic RNG (Math.random is predictable).
export function generateLicenseKeyString() {
  const segment = () => Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('')
  return `MSO-${segment()}-${segment()}-${segment()}`
}

export async function findKeyByOrder(orderId: string) {
  const { data } = await supabaseAdmin
    .from('license_keys')
    .select('key, customer_email, is_revoked, max_activations')
    .eq('order_id', orderId)
    .maybeSingle()
  return data
}

export async function createLicenseKey({
  tier,
  maxActivations = MAX_ACTIVATIONS,
  customerEmail,
  customerName,
  paymentProvider,
  orderId,
  claimMachineId,
  payment,
}: {
  tier: 'basic' | 'pro' | 'lifetime'
  maxActivations?: number
  customerEmail: string
  customerName?: string | null
  paymentProvider: string
  orderId?: string | null
  /** Machine that started checkout in the app; lets the app auto-claim the key. */
  claimMachineId?: string | null
  /** What the customer paid / what settled, in the currency's smallest unit. */
  payment?: {
    amountMinor?: number | null
    currency?: string | null
    settlementAmountMinor?: number | null
    settlementCurrency?: string | null
  } | null
}): Promise<{ key: string; created: boolean }> {
  const key = generateLicenseKeyString()

  const row: Record<string, unknown> = {
    key,
    tier,
    max_activations: maxActivations,
    is_revoked: false,
    customer_email: customerEmail,
    customer_name: customerName ?? null,
    payment_provider: paymentProvider,
    order_id: orderId ?? null,
  }
  if (claimMachineId) row.claim_machine_id = claimMachineId
  const paymentColumns: Record<string, unknown> = {}
  if (payment) {
    if (Number.isFinite(payment.amountMinor)) paymentColumns.amount_minor = payment.amountMinor
    if (payment.currency) paymentColumns.currency = payment.currency
    if (Number.isFinite(payment.settlementAmountMinor)) paymentColumns.settlement_amount_minor = payment.settlementAmountMinor
    if (payment.settlementCurrency) paymentColumns.settlement_currency = payment.settlementCurrency
  }
  Object.assign(row, paymentColumns)

  let { error } = await supabaseAdmin.from('license_keys').insert([row])

  // The claim and payment-amount columns come from SQL migrations. If one
  // hasn't been applied yet, never lose a paid customer's key over it — store
  // without those extras (the emailed key still works) and log so it gets fixed.
  if (error && claimMachineId && /claim_machine_id/.test(error.message)) {
    console.error('claim_machine_id column missing — run the license_keys migration. Saving key without it.')
    delete row.claim_machine_id
    ;({ error } = await supabaseAdmin.from('license_keys').insert([row]))
  }
  if (error && /amount_minor|currency/.test(error.message)) {
    console.error('payment amount columns missing — run supabase/migrations/2026-12-revenue-tracking.sql. Saving key without them.')
    for (const column of Object.keys(paymentColumns)) delete row[column]
    ;({ error } = await supabaseAdmin.from('license_keys').insert([row]))
  }

  // A concurrent webhook delivery for the same payment already created the key
  // (unique index on order_id): hand back that one instead of minting a second.
  if (error && error.code === '23505' && orderId) {
    const existing = await findKeyByOrder(orderId)
    if (existing) return { key: existing.key, created: false }
  }

  if (error) throw new Error(error.message)
  return { key, created: true }
}

export async function revokeByOrder(orderId: string, reason: string) {
  const { data, error } = await supabaseAdmin
    .from('license_keys')
    .update({ is_revoked: true })
    .eq('order_id', orderId)
    .select('key')
  if (error) throw new Error(error.message)
  console.log(`Revoked ${data?.length ?? 0} license(s) for order ${orderId}: ${reason}`)
}

const SUPPORT_EMAIL = 'support@macdiskcleaner.com'

export async function sendLicenseEmail({ to, licenseKey, macs = 1, test = false }: { to: string; licenseKey: string; macs?: number; test?: boolean }) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    // Loud on purpose: the webhook fails, the payment provider retries, and the
    // customer can still get the key from the success page or the app.
    throw new Error('RESEND_API_KEY is not set — license email not sent')
  }

  const resend = new Resend(apiKey)

  // Falls back to Resend's shared sandbox sender until macdiskcleaner.com is
  // verified in Resend (sending from an unverified custom domain fails) —
  // set RESEND_FROM_EMAIL once the domain's DNS records are added and
  // verified, no code change needed then.
  const from = process.env.RESEND_FROM_EMAIL || 'MacDiskCleaner <onboarding@resend.dev>'

  const { subject, text, html } = licenseEmail({ licenseKey, macs, test })
  const { error } = await resend.emails.send({
    from,
    to,
    // Answers go to the inbox that is read (mail to support@ is not forwarded yet).
    replyTo: process.env.SUPPORT_REPLY_TO || process.env.CONTACT_NOTIFICATION_EMAIL || SUPPORT_EMAIL,
    subject,
    text,
    html,
  })

  if (error) throw new Error(`Resend rejected the license email: ${error.message}`)
}

/**
 * Tells the owner about a new sale: plan, amount, customer and order. Sent to
 * SALES_NOTIFICATION_EMAIL, or the contact-form inbox if that isn't set.
 * Never throws: a missed owner email must not fail the webhook, or the
 * customer's license email would be retried and duplicated.
 */
export async function notifyNewSale({
  plan,
  amountMinor,
  currency,
  customerEmail,
  orderId,
}: {
  plan: 'pro' | 'family'
  amountMinor?: number | null
  currency?: string | null
  customerEmail: string
  orderId: string
}) {
  try {
    const to = process.env.SALES_NOTIFICATION_EMAIL || process.env.CONTACT_NOTIFICATION_EMAIL
    const apiKey = process.env.RESEND_API_KEY
    if (!to || !apiKey) return
    const amount =
      typeof amountMinor === 'number' && currency
        ? new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amountMinor / 100)
        : 'amount unknown'
    const planName = plan === 'family' ? 'Family (5 Macs)' : 'Pro (1 Mac)'
    const resend = new Resend(apiKey)
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'MacDiskCleaner <onboarding@resend.dev>',
      to,
      subject: `New sale: MacDiskCleaner ${planName} — ${amount}`,
      text: [
        `Plan: ${planName}`,
        `Amount: ${amount}`,
        `Customer: ${customerEmail}`,
        `Order: ${orderId}`,
        '',
        'The license key was created and emailed to the customer.',
      ].join('\n'),
    })
  } catch (error) {
    console.error('Sale notification failed (non-fatal):', error instanceof Error ? error.message : error)
  }
}
