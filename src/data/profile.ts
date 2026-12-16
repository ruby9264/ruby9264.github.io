

export const PROFILE = {
  name: 'Ruby',
  mark: 'R',
  role: 'Business Computing • Business Analysis • Digital Solutions',
  wordmark: 'R // MOON STATION',
  location: 'Botahtaung, Yangon, Myanmar',
  /** Split so no plain-text mailto ever reaches the markup (§S10). */
  email: { user: 'rubytitanx', domain: 'gmail.com' },
  /** §12 flagged the CV's URL as incomplete; Ruby supplied the full handle. */
  linkedin: 'https://linkedin.com/in/ruby-474067229',
  github: 'https://github.com/ruby9264',
  cv: `${import.meta.env.BASE_URL}Ruby-CV-2026.pdf`,
} as const

/** §S10 — assembled at click time, never rendered as a harvestable string. */
export const emailAddress = () => `${PROFILE.email.user}@${PROFILE.email.domain}`
export const emailObfuscated = () =>
  `${PROFILE.email.user} [at] ${PROFILE.email.domain.replace('.', ' [dot] ')}`

/** §S01 — "final copy, use verbatim". */
export const HERO = {
  kicker: "HELLO, I'M",
  name: 'RUBY',
  role: 'Business Computing • Business Analysis • Digital Solutions',
  lead: 'Exploring the intersection of business, technology, research and human-centred design.',
  description: 'Final-year Business Computing honours student interested in understanding complex problems, developing practical solutions and improving digital experiences.',
  availability: 'Open to internship, junior and collaborative freelance project opportunities.',
  primaryCta: 'View my work',
  secondaryCta: 'Download CV',
  /** §S01 edge case: the button is disabled with this tooltip if the PDF is absent. */
  cvMissingHint: 'CV update in progress',
  scrollHint: 'scroll to launch',
} as const

export const FOOTER = {
  signOff: 'Come visit again. See you, space traveller.',
  subLine: 'Thanks for stopping by my space. ✦',
  colophon: 'Built with React, Tailwind and too much coffee. Pixel art hand-placed by R.',
  legal: '© 2026 Ruby — R // Moon Station · Made in Yangon',
  columns: {
    navigate: 'NAVIGATE',
    elsewhere: 'ELSEWHERE',
    thisSite: 'THIS SITE',
  },
} as const

export const NOT_FOUND = {
  code: '404',
  message: "Lost in space. This page drifted off somewhere — let's get you back.",
  cta: 'Back to the station',
} as const
