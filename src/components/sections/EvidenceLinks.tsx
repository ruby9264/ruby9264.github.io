import { evidenceHref, type EvidenceLink } from '@/data/links'
import { GlyphExternal } from '@/components/pixel/PixelGlyph'

export function EvidenceLinks({ links }: { links: EvidenceLink[] }) {
  const visible = links.flatMap((link) => {
    const href = evidenceHref(link.href)
    return href ? [{ ...link, href }] : []
  })
  if (!visible.length) return null
  return (
    <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
      {visible.map((link) => (
        <li key={`${link.label}-${link.href}`}>
          <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 font-ui text-small font-semibold underline">
            {link.label}{link.sample ? <span className="font-normal text-[color:var(--ink-mute)]">(sample)</span> : null}<GlyphExternal aria-hidden="true" className="flex-none" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
