// The license email a customer gets after buying (and that the admin panel
// re-sends). A copy lives in apps/admin/lib/licenseEmailTemplate.ts — keep
// the two files identical.
//
// Email-safe HTML: tables for layout, inline styles only, no web fonts or
// scripts, images from the live site, and a plain-text version for clients
// that don't show HTML.

const SITE = 'https://www.macdiskcleaner.com'

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export function licenseEmail({ licenseKey, macs = 1, test = false }: { licenseKey: string; macs?: number; test?: boolean }) {
  const family = macs > 1
  const planText = family ? `Family · up to ${macs} Macs` : 'Pro · 1 Mac'
  const macsText = family ? `up to ${macs} Macs` : 'one Mac'
  const moveText = family ? 'To free a slot for another Mac' : 'To move it to a new Mac'
  const key = esc(licenseKey)
  const subject = `${test ? '[Test] ' : ''}${family ? `Your MacDiskCleaner Family license key (${macs} Macs)` : 'Your MacDiskCleaner Pro license key'}`

  const text = [
    'Thanks for going Pro!',
    '',
    `Your MacDiskCleaner license key (${planText}):`,
    licenseKey,
    '',
    'Bought from inside the app? It unlocks by itself, nothing to paste.',
    '',
    'Otherwise:',
    '1. Open MacDiskCleaner (download it at ' + SITE + '/downloads if needed).',
    '2. Click "Unlock Pro", then "Enter License Key".',
    '3. Paste the key and press Activate.',
    '',
    ...(family
      ? [`Use it on all ${macs} Macs: there is one key for the whole family. Activate it on each Mac, one by one:`, ...Array.from({ length: macs }, (_, i) => `- Mac ${i + 1}: steps 1-3 with the same key`), '']
      : []),
    `This key works on ${macsText}. ${moveText}, choose Deactivate License in the app on the old Mac first, or write to us and we will move it for you.`,
    '',
    '30-day refund, no questions asked.',
    `Need help? ${SITE}/contact`,
  ].join('\n')

  const step = (n: number, body: string) => `
              <tr>
                <td width="28" valign="top" style="padding: 0 0 12px 0;">
                  <div style="width: 22px; height: 22px; border-radius: 11px; background: #E8F1FF; color: #007AFF; font-size: 12px; font-weight: 700; line-height: 22px; text-align: center;">${n}</div>
                </td>
                <td valign="top" style="padding: 1px 0 12px 8px; font-size: 15px; line-height: 1.5; color: #1D1D1F;">${body}</td>
              </tr>`

  // Family: one row per Mac, so it's clear the same key goes on each of them.
  const macRow = (n: number) => `
                <tr>
                  <td style="padding: 9px 14px; border-top: ${n === 1 ? '0' : '1px solid #E8E8ED'}; font-size: 14px; font-weight: 600; color: #1D1D1F; white-space: nowrap;">Mac ${n}</td>
                  <td align="right" style="padding: 9px 14px; border-top: ${n === 1 ? '0' : '1px solid #E8E8ED'}; font-size: 13px; color: #6E6E73;">Steps 1–3 with the same key</td>
                </tr>`
  const familyBlock = `
              <p style="margin: 8px 0 10px 0; font-size: 15px; font-weight: 600; color: #1D1D1F;">Use it on all ${macs} Macs</p>
              <p style="margin: 0 0 12px 0; font-size: 14px; line-height: 1.5; color: #6E6E73;">There is one key for the whole family. Activate it on each Mac, one by one:</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border: 1px solid #E8E8ED; border-radius: 12px; margin: 0 0 16px 0;">${Array.from({ length: Math.min(macs, 10) }, (_, i) => macRow(i + 1)).join("")}
              </table>`

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<title>${esc(subject)}</title>
</head>
<body style="margin: 0; padding: 0; background: #F5F5F7; -webkit-text-size-adjust: 100%;">
  <div style="display: none; max-height: 0; overflow: hidden; opacity: 0;">Your license key is inside: ${key}. Paste it in MacDiskCleaner to unlock Pro.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background: #F5F5F7;">
    <tr>
      <td align="center" style="padding: 32px 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 520px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;">
          <tr>
            <td style="background: #FFFFFF; border-radius: 18px; padding: 24px 32px 28px 32px; border: 1px solid #E8E8ED;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin: 0 0 24px 0;">
                <tr>
                  <td valign="middle" style="padding: 0 10px 0 0;">
                    <a href="${SITE}" style="text-decoration: none;"><img src="${SITE}/logo.jpg" width="36" height="36" alt="" style="display: block; border: 0; border-radius: 9px;"></a>
                  </td>
                  <td valign="middle">
                    <a href="${SITE}" style="font-size: 17px; font-weight: 700; color: #1D1D1F; text-decoration: none; letter-spacing: -0.01em;">MacDiskCleaner</a>
                  </td>
                </tr>
              </table>
              <div style="height: 1px; background: #E8E8ED; margin: 0 0 28px 0; line-height: 1px; font-size: 1px;">&nbsp;</div>
              ${test ? '<p style="margin: 0 0 16px 0; font-size: 12px; font-weight: 600; color: #B25000;">TEST EMAIL · this sample key activates nothing</p>' : ''}
              <h1 style="margin: 0 0 8px 0; font-size: 24px; line-height: 1.25; font-weight: 700; color: #1D1D1F; letter-spacing: -0.01em;">Thanks for going Pro!</h1>
              <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 1.55; color: #6E6E73;">Your license key is below. Keep this email: you'll need the key if you reinstall the app or move to a new Mac.</p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" style="background: #F5F9FF; border: 1px dashed #9CC3FF; border-radius: 14px; padding: 18px 16px;">
                    <div style="font-size: 11px; font-weight: 600; letter-spacing: 0.08em; color: #6E6E73; text-transform: uppercase;">Your license key</div>
                    <div style="margin: 8px 0 6px 0; font-family: 'SF Mono', Menlo, Consolas, 'Courier New', monospace; font-size: 19px; font-weight: 700; color: #007AFF; letter-spacing: 0.02em; white-space: nowrap;">${key}</div>
                    <div style="font-size: 12px; color: #6E6E73;">${esc(planText)} · one-time purchase</div>
                  </td>
                </tr>
              </table>

              <p style="margin: 24px 0 14px 0; font-size: 14px; line-height: 1.5; color: #1D1D1F; background: #F2FBF4; border-radius: 10px; padding: 10px 14px;"><strong>Bought from inside the app?</strong> It unlocks by itself, nothing to paste.</p>

              <p style="margin: 0 0 12px 0; font-size: 15px; font-weight: 600; color: #1D1D1F;">Otherwise, activate in 3 steps</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${step(1, `Open <strong>MacDiskCleaner</strong> on ${family ? 'the Mac' : 'your Mac'}.`)}${step(2, 'Click <strong>Unlock Pro</strong>, then <strong>Enter License Key</strong>.')}${step(3, 'Paste the key and press <strong>Activate</strong>.')}
              </table>

${family ? familyBlock : ''}
              <table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin: 8px auto 24px auto;">
                <tr>
                  <td style="background: #007AFF; border-radius: 10px;">
                    <a href="${SITE}/downloads" style="display: inline-block; padding: 11px 20px; font-size: 14px; font-weight: 600; color: #FFFFFF; text-decoration: none;">Download MacDiskCleaner</a>
                  </td>
                </tr>
              </table>

              <p style="margin: 0; padding-top: 18px; border-top: 1px solid #E8E8ED; font-size: 13px; line-height: 1.55; color: #6E6E73;">This key works on <strong style="color: #1D1D1F;">${macsText}</strong>. ${moveText}, choose <em>Deactivate License</em> in the app on the old Mac first, or <a href="${SITE}/contact" style="color: #007AFF; text-decoration: none;">write to us</a> and we'll move it for you.</p>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding: 20px 8px 0 8px; font-size: 12px; line-height: 1.6; color: #86868B;">
              30-day refund, no questions asked.<br>
              Need help? <a href="${SITE}/contact" style="color: #007AFF; text-decoration: none;">Contact us</a><br>
              <a href="${SITE}" style="color: #86868B; text-decoration: none;">macdiskcleaner.com</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  return { subject, text, html }
}
