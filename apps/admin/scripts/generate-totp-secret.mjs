#!/usr/bin/env node
// Generates a secret for admin two-factor login (TOTP).
//   node apps/admin/scripts/generate-totp-secret.mjs
// 1. Add the printed otpauth:// link (or the secret) to an authenticator app
//    (Google Authenticator, 1Password, Authy, ...).
// 2. Set ADMIN_TOTP_SECRET=<secret> in the admin project's Vercel env vars
//    (and apps/admin/.env.local for local use), then redeploy.
// From then on the login page asks for the 6-digit code. Remove the env var
// to turn it off again. Keep the secret private — it's as sensitive as the password.
import { randomBytes } from 'node:crypto'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
const bytes = randomBytes(20)
let bits = 0
let value = 0
let secret = ''
for (const byte of bytes) {
  value = (value << 8) | byte
  bits += 8
  while (bits >= 5) {
    secret += ALPHABET[(value >>> (bits - 5)) & 31]
    bits -= 5
  }
}
if (bits > 0) secret += ALPHABET[(value << (5 - bits)) & 31]

const label = encodeURIComponent('MacDiskCleaner Admin')
console.log(`ADMIN_TOTP_SECRET=${secret}`)
console.log(`otpauth://totp/${label}?secret=${secret}&issuer=MacDiskCleaner&digits=6&period=30`)
