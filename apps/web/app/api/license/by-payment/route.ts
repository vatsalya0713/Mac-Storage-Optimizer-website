import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { rateLimit, clientIp } from '@/lib/rateLimit'
import { boundedString, LIMITS } from '@/lib/validate'

// Polled by the /success page right after checkout. The Dodo webhook that
// creates the license key can land a moment after the browser redirect, so
// this may 404 for the first second or two — the client retries.
export async function GET(request: NextRequest) {
  if (!rateLimit(`by-payment:${clientIp(request)}`, 60, 60_000)) {
    return NextResponse.json({ error: 'not_ready' }, { status: 429 })
  }
  const paymentId = boundedString(request.nextUrl.searchParams.get('payment_id'), LIMITS.paymentId)
  if (!paymentId) {
    return NextResponse.json({ error: 'payment_id is required' }, { status: 400 })
  }

  // Only right after the purchase (the success page), and never a revoked
  // key: a payment ID that leaks later (a forwarded receipt, a shared
  // screenshot of the URL) can't be used to read the key. The customer
  // always has it in their email, and support can re-send it.
  const since = new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString()
  const { data, error } = await supabaseAdmin
    .from('license_keys')
    .select('key')
    .eq('order_id', paymentId)
    .eq('is_revoked', false)
    .gte('created_at', since)
    .maybeSingle()

  if (error) {
    console.error('by-payment lookup failed:', error.message)
    return NextResponse.json({ error: 'Lookup failed' }, { status: 500 })
  }

  if (!data) {
    return NextResponse.json({ error: 'not_ready' }, { status: 404 })
  }

  return NextResponse.json({ key: data.key })
}
