// Search text goes into a PostgREST `.or()` filter string, where `,` `(` `)`
// are syntax and `%` `*` `\` are wildcards/escapes — unescaped, a search box
// could add filter clauses or break the query. Strip those characters and
// cap the length. Returns null when nothing searchable is left.
export function safeSearchTerm(q: string | undefined | null): string | null {
  if (!q) return null
  const safe = q.replace(/[,()%*\\:"]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 100)
  return safe || null
}
