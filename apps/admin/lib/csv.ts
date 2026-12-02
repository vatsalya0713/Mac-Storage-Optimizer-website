// Minimal CSV encoder: quotes any field containing a comma, quote, or
// newline, and doubles embedded quotes — the standard RFC 4180 escaping,
// enough for the plain text/number fields this admin panel exports.
function csvField(value: unknown): string {
  let s = value === null || value === undefined ? '' : String(value)
  // Formula injection: customer-supplied text (e.g. a checkout name of
  // `=HYPERLINK(...)`) would run as a formula when the export is opened in
  // Excel/Sheets. A leading apostrophe makes the cell plain text. Only
  // strings are touched, so numeric amounts stay numeric.
  if (typeof value === 'string' && /^[=+\-@\t\r]/.test(s)) s = `'${s}`
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

export function toCsv(headers: string[], rows: unknown[][]): string {
  const lines = [headers.map(csvField).join(','), ...rows.map((row) => row.map(csvField).join(','))]
  return lines.join('\r\n')
}
