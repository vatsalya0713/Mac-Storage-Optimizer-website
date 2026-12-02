'use server'

import { supabaseAdmin } from '@/lib/supabase'
import { verifySession, audit } from '@/lib/dal'
import { revalidatePath } from 'next/cache'

export async function getReleases() {
  await verifySession()
  const { data, error } = await supabaseAdmin
    .from('app_releases')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return data ?? []
}

export async function updateReleaseNotes(id: string, notes: string[]) {
  await verifySession()
  const { error } = await supabaseAdmin.from('app_releases').update({ notes }).eq('id', id)
  if (error) throw new Error(error.message)
  await audit('release.edit_notes', id, { notes })
  revalidatePath('/releases')
}

const VERSION_PATTERN = /^\d+\.\d+\.\d+$/
const MAX_DMG_BYTES = 50 * 1024 * 1024 // Supabase Storage object limit for the bucket
const objectPathFor = (version: string) => `MacDiskCleaner-${version}.dmg`

// Publishing a release is two steps because the DMG (~5 MB) is far bigger
// than what a Server Action (1 MB default) or a Vercel function (4.5 MB) will
// accept as a request body. So the browser uploads the file straight to
// Supabase Storage with a short-lived signed URL, and the server then reads
// the stored object back to compute the SHA-256 itself — the checksum the
// updater and install.sh verify is never taken from the client.

// Step 1: validate and hand the browser a one-off upload URL.
export async function prepareReleaseUpload(version: string, sizeBytes: number) {
  await verifySession()
  const v = version?.trim()
  if (!v || !VERSION_PATTERN.test(v)) throw new Error('Version must look like 1.2.3')
  if (!Number.isFinite(sizeBytes) || sizeBytes <= 0) throw new Error('Choose a .dmg file to upload')
  if (sizeBytes > MAX_DMG_BYTES) throw new Error('File is over the 50 MB storage limit — raise it in Supabase Storage first')

  const { data: existing } = await supabaseAdmin.from('app_releases').select('id').eq('version', v).maybeSingle()
  if (existing) throw new Error(`Version ${v} already exists — use a new version number`)

  // upsert: a previous attempt for this (unpublished) version may have left
  // its file behind; published versions are already blocked above.
  const { data, error } = await supabaseAdmin.storage
    .from('releases')
    .createSignedUploadUrl(objectPathFor(v), { upsert: true })
  if (error || !data) throw new Error(`Could not start upload: ${error?.message ?? 'no upload URL returned'}`)

  return { signedUrl: data.signedUrl }
}

// Step 2: the file is in storage — hash it server-side, record the release,
// and make it current.
export async function finalizeRelease(input: { version: string; notes: string; minMacOS: string }) {
  await verifySession()
  const version = input.version?.trim()
  if (!version || !VERSION_PATTERN.test(version)) throw new Error('Version must look like 1.2.3')
  const minMacOS = input.minMacOS?.trim() || '14'
  const notes = (input.notes ?? '').split('\n').map((n) => n.trim()).filter(Boolean)
  const objectPath = objectPathFor(version)

  const { data: blob, error: downloadError } = await supabaseAdmin.storage.from('releases').download(objectPath)
  if (downloadError || !blob) throw new Error(`Uploaded file not found in storage: ${downloadError?.message ?? 'empty'}`)

  const bytes = new Uint8Array(await blob.arrayBuffer())
  if (bytes.byteLength === 0) throw new Error('The uploaded file is empty')
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  const sha256 = Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('')

  const { data: pub } = supabaseAdmin.storage.from('releases').getPublicUrl(objectPath)

  // Insert as not-current first, then switch — if the insert fails, the
  // previously current release stays current instead of leaving none.
  const { data: row, error: insertError } = await supabaseAdmin
    .from('app_releases')
    .insert([
      {
        version,
        build: null,
        notes,
        dmg_path: pub.publicUrl,
        sha256,
        size_bytes: bytes.byteLength,
        min_macos: minMacOS,
        is_current: false,
      },
    ])
    .select('id')
    .single()
  if (insertError || !row) {
    // Don't leave an orphaned, unreferenced file in storage.
    await supabaseAdmin.storage.from('releases').remove([objectPath])
    throw new Error(insertError?.message ?? 'Could not save the release')
  }

  await audit('release.publish', version, { sha256, sizeBytes: bytes.byteLength })
  await setCurrentRelease(row.id)
}

// Rolls the app's self-update back (or forward) to a previously built
// version — no new binary needed, since every row already has its own
// verified .dmg on the website. Only one row can be "current" at a time.
export async function setCurrentRelease(id: string) {
  await verifySession()
  // Refuse to point every Mac at a file that no longer exists (e.g. an old
  // CLI-released DMG that has since been pruned from the website).
  const { data: target, error: lookupError } = await supabaseAdmin
    .from('app_releases')
    .select('version, dmg_path')
    .eq('id', id)
    .single()
  if (lookupError || !target) throw new Error(lookupError?.message ?? 'Release not found')
  const url = target.dmg_path.startsWith('http') ? target.dmg_path : `https://www.macdiskcleaner.com${target.dmg_path}`
  const head = await fetch(url, { method: 'HEAD', cache: 'no-store' }).catch(() => null)
  if (!head?.ok) {
    throw new Error(`The DMG for ${target.version} is not downloadable (${head ? head.status : 'unreachable'}) — re-upload it before making it current`)
  }

  const { error: clearError } = await supabaseAdmin.from('app_releases').update({ is_current: false }).eq('is_current', true)
  if (clearError) throw new Error(clearError.message)
  const { error } = await supabaseAdmin.from('app_releases').update({ is_current: true }).eq('id', id)
  if (error) throw new Error(error.message)
  await audit('release.make_current', target.version)
  revalidatePath('/releases')
}
