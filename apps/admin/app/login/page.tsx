import LoginForm from './LoginForm'
import { totpSecret } from '@/lib/totp'

export const dynamic = 'force-dynamic'

// Server component so the form knows whether to ask for a 2FA code
// (ADMIN_TOTP_SECRET set) without exposing the secret to the browser.
export default function LoginPage() {
  return <LoginForm totpEnabled={totpSecret() !== null} />
}
