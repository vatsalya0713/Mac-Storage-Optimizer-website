import { NextRequest, NextResponse } from 'next/server'
import { SESSION_COOKIE, readSessionCookie } from '@/lib/session'
import { supabaseAdmin } from '@/lib/supabase'

// Revokes this session server-side (not just the browser cookie), so a copy
// of the cookie taken before logout stops working too.
export async function POST(request: NextRequest) {
  const claims = readSessionCookie(request.cookies.get(SESSION_COOKIE)?.value)
  if (claims) {
    const { error } = await supabaseAdmin
      .from('admin_sessions')
      .update({ revoked_at: new Date().toISOString() })
      .eq('id', claims.sid)
      .is('revoked_at', null)
    if (error) console.error('session revoke on logout failed (non-fatal):', error.message)
  }

  const response = NextResponse.redirect(new URL('/login', request.url), { status: 303 })
  response.cookies.delete(SESSION_COOKIE)
  return response
}
