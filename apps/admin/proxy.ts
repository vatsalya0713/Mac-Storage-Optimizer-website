import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { SESSION_COOKIE, readSessionCookie } from './lib/session'

// Optimistic gate in front of every route: is there a validly signed,
// unexpired session cookie? No database access here (Proxy runs on every
// request, prefetches included). The authoritative check — is that session
// still active, not revoked? — is verifySession() in lib/dal.ts, which every
// page, Server Action and API route calls itself.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === '/login' || pathname.startsWith('/api/login')) {
    return NextResponse.next()
  }

  if (!readSessionCookie(request.cookies.get(SESSION_COOKIE)?.value)) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('from', pathname)
    const response = NextResponse.redirect(loginUrl)
    response.cookies.delete(SESSION_COOKIE) // drop expired/old-format cookies
    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:jpg|png|svg|ico)).*)',
}
