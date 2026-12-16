import { evidenceHref, type EvidenceLink } from '@/data/links'
import { GlyphExternal } from '@/components/pixel/PixelGlyph'
import { useState } from 'react'
import { EvidencePreview } from './EvidencePreview'

export function EvidenceLinks({ links }: { links: EvidenceLink[] }) {
  const [preview, setPreview] = useState<EvidenceLink | null>(null)
  const visible = links.flatMap((link) => {
    const href = evidenceHref(link.href)
    return href ? [{ ...link, href }] : []
  })
  if (!visible.length) return null
  return (
    <>
    <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
      {visible.map((link) => (
        <li key={`${link.label}-${link.href}`}>
          <button type="button" onClick={() => setPreview(link)} aria-haspopup="dialog" className="inline-flex min-h-[44px] items-center gap-2 text-left font-ui text-small font-semibold underline">
            {link.label}{link.sample ? <span className="font-normal text-[color:var(--ink-mute)]">(sample)</span> : null}<GlyphExternal aria-hidden="true" className="flex-none" />
            <span className="sr-only"> (opens a preview)</span>
          </button>
        </li>
      ))}
    </ul>
    {preview ? <EvidencePreview link={preview} onClose={() => setPreview(null)} /> : null}
    </>
  )
}
