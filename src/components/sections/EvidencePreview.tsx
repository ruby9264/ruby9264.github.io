import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PixelButton } from '@/components/pixel/PixelButton'
import { getLenis } from '@/hooks/useLenis'
import type { EvidenceLink } from '@/data/links'
import './evidence-preview.css'

export function EvidencePreview({ link, onClose }: { link: EvidenceLink; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const [failed, setFailed] = useState(false)
  const image = /\.(svg|png|jpe?g|webp|gif)(?:[?#]|$)/i.test(link.href)
  const figma = /^https:\/\/(www\.)?figma\.com\//i.test(link.href)
  const behanceProfile = /^https:\/\/(www\.)?behance\.net\/[^/?#]+\/?(?:[?#].*)?$/i.test(link.href)
  const source = figma ? `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(link.href)}` : link.href

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    const parentDialog = document.querySelector('[role="dialog"][aria-modal="true"]')
    document.body.style.overflow = 'hidden'
    const lenis = getLenis()
    lenis?.stop()
    const element = dialog.current!
    element.showModal()
    return () => {
      element.close()
      document.body.style.overflow = previousOverflow
      if (!parentDialog) lenis?.start()
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  return createPortal(
    <dialog ref={dialog} data-evidence-preview aria-labelledby={titleId}
      className="evidence-preview" data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); event.stopPropagation(); onClose() }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose()
      }}
    >
      <div className="flex items-center justify-between gap-4 border-b-2 border-[color:var(--line)] p-4">
        <h2 id={titleId} className="min-w-0 font-ui text-h3 font-bold">{link.label}{link.sample ? ' (sample)' : ''}</h2>
        <PixelButton tone="secondary" onClick={onClose} className="flex-none">Close</PixelButton>
      </div>
      <div className="evidence-preview__media">
        {behanceProfile ? (
          <div className="flex min-h-[240px] flex-col items-center justify-center gap-6 p-8 text-center">
            <h3 className="font-ui text-h3 font-bold">My Behance portfolio</h3>
            <p className="max-w-measure text-[color:var(--ink-soft)]">Explore my UI/UX projects and design work on Behance.</p>
            <PixelButton href={link.href}>Open Behance</PixelButton>
          </div>
        ) : failed ? <p className="p-6">This media could not be loaded. Use the full-page link below to view it.</p> : image ? (
          <img src={source} alt={link.sample ? 'Sample evidence placeholder — replace with your own media' : link.label} onError={() => setFailed(true)} />
        ) : (
          <iframe src={source} title={link.label} referrerPolicy="no-referrer" allow="fullscreen" onError={() => setFailed(true)} />
        )}
      </div>
      <p className="border-t-2 border-[color:var(--line)] px-4 py-3 text-small text-[color:var(--ink-soft)]">
        {behanceProfile ? 'This portfolio opens in the same tab.' : <>
          Some websites restrict embedded previews. <a href={link.href} className="inline-flex min-h-[44px] items-center underline">View full page in this tab</a>
        </>}
      </p>
    </dialog>, document.body,
  )
}
