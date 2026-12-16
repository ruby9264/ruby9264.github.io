/** Add a public URL or a /media/file.pdf path. Empty URLs are hidden. */
export type EvidenceLink = { label: string; href: string; sample?: boolean }

export function evidenceHref(href: string): string | null {
  const value = href.trim()
  if (!value || (!/^https?:\/\//i.test(value) && !/^\/(?!\/)/.test(value))) return null
  return value.startsWith('/') ? `${import.meta.env.BASE_URL}${value.slice(1)}` : value
}
