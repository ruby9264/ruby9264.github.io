import { useId } from 'react'
import type { ExploringIconName } from '@/data/exploring'

const COLOURS = {
  design: ['#F5D4BA', '#C7BEE8'],
  'primary-ict': ['#D6EDD4', '#98CCD4'],
  igcse: ['#F8DE9A', '#DBC7E9'],
} as const

/** Decorative vector badges: design, digital learning and business education. */
export function ExploringIcon({ name }: { name: ExploringIconName }) {
  const gradient = `exploring-${useId().replace(/:/g, '')}`
  const [start, end] = COLOURS[name]

  return (
    <svg width="44" height="44" viewBox="0 0 80 80" fill="none" aria-hidden="true" focusable="false" className="flex-none">
      <defs>
        <linearGradient id={gradient} x1="10" y1="5" x2="72" y2="76" gradientUnits="userSpaceOnUse">
          <stop stopColor={start} />
          <stop offset="1" stopColor={end} />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="76" height="76" rx="22" fill={`url(#${gradient})`} />
      <rect x="2.5" y="2.5" width="75" height="75" rx="21.5" stroke="white" strokeOpacity=".5" />
      <ellipse cx="40" cy="64" rx="25" ry="4" fill="#234151" fillOpacity=".12" />

      {name === 'design' ? (
        <g stroke="#234151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="14" y="20" width="48" height="38" rx="7" fill="#FFF2D4" />
          <path d="M15 30h46" strokeOpacity=".35" />
          <circle cx="21" cy="25" r="1.5" fill="#E99B83" stroke="none" />
          <circle cx="27" cy="25" r="1.5" fill="#F2B84B" stroke="none" />
          <circle cx="33" cy="25" r="1.5" fill="#88BDB1" stroke="none" />
          <rect x="21" y="36" width="16" height="15" rx="4" fill="#88BDB1" strokeOpacity=".6" />
          <path d="M44 37h10M44 43h7" strokeOpacity=".5" />
          <path d="m50 44 1 22 6-7 9-1Z" fill="#E99B83" />
          <path d="m60 17 2-4m4 10 5-1" stroke="#FFF2D4" strokeWidth="3" />
          <circle cx="15" cy="14" r="3" fill="#FFF2D4" stroke="none" />
        </g>
      ) : name === 'primary-ict' ? (
        <g stroke="#234151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="14" y="18" width="48" height="34" rx="6" fill="#FFF2D4" />
          <rect x="19" y="23" width="38" height="23" rx="3" fill="#B7DBD0" stroke="none" />
          <path d="M38 30c-4-3-9-3-13-1v12c4-2 9-2 13 1 4-3 9-3 13-1V29c-4-2-9-2-13 1Z" fill="#FFF2D4" />
          <path d="M38 31v10M33 52v7m10-7v7M27 60h23" />
          <circle cx="60" cy="57" r="11" fill="#F2B84B" />
          <path d="m60 50 1.8 4.8 4.7 2.2-4.7 1.7-1.8 4.8-1.8-4.8-4.7-1.7 4.7-2.2Z" fill="#FFF2D4" stroke="none" />
          <circle cx="19" cy="62" r="3" fill="#FFF2D4" stroke="none" />
          <path d="m64 15 3-3m1 10h4" stroke="#FFF2D4" strokeWidth="3" />
        </g>
      ) : (
        <g stroke="#234151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="17" y="20" width="44" height="34" rx="5" fill="#FFF2D4" />
          <path d="m12 55 5-1h44l6 1-3 6H15Z" fill="#88BDB1" />
          <rect x="25" y="39" width="6" height="9" rx="2" fill="#88BDB1" stroke="none" />
          <rect x="36" y="33" width="6" height="15" rx="2" fill="#A9A1D5" stroke="none" />
          <rect x="47" y="27" width="6" height="21" rx="2" fill="#F2B84B" stroke="none" />
          <path d="m25 32 12-6 8-7" strokeOpacity=".55" />
          <path d="m40 19 6-1-1 6" strokeOpacity=".55" />
          <path d="m58 14 11 5-11 5-11-5Z" fill="#A9A1D5" />
          <path d="M51 22v5c4 3 10 3 14 0v-5m4-3v9" />
          <circle cx="17" cy="15" r="3" fill="#FFF2D4" stroke="none" />
          <path d="M69 41v6m-3-3h6" stroke="#FFF2D4" strokeWidth="3" />
        </g>
      )}
    </svg>
  )
}
