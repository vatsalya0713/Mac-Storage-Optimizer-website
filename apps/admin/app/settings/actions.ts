'use server'

import { revalidatePath } from 'next/cache'
import { supabaseAdmin } from '@/lib/supabase'
import { verifySession, audit } from '@/lib/dal'

export async function revokeSession(id: string) {
  const session = await verifySession()
  if (id === session.sessionId) throw new Error('Use Log Out to end your own session')
  const { error } = await supabaseAdmin
    .from('admin_sessions')
    .update({ revoked_at: new Date().toISOString() })
    .eq('id', id)
    .is('revoked_at', null)
  if (error) throw new Error(error.message)
  await audit('session.revoke', id)
  revalidatePath('/settings')
}

// "Sign out everywhere else" — e.g. after using a shared computer, or if a
// session listed here isn't recognised.
export async function revokeOtherSessions() {
  const session = await verifySession()
  const { error } = await supabaseAdmin
    .from('admin_sessions')
    .update({ revoked_at: new Date().toISOString() })
    .is('revoked_at', null)
    .neq('id', session.sessionId)
  if (error) throw new Error(error.message)
  await audit('session.revoke_others')
  revalidatePath('/settings')
}
