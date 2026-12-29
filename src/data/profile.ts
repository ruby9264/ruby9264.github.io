

export const PROFILE = {
  name: 'Ruby',
  mark: 'R',
  role: 'Business & Systems Analysis • Project Management',
  wordmark: 'R // MOON STATION',
  location: 'Botahtaung, Yangon, Myanmar',
  /** Shared public contact address. */
  email: { user: 'rubytitanx', domain: 'gmail.com' },
  /** §12 flagged the CV's URL as incomplete; Ruby supplied the full handle. */
  linkedin: 'https://linkedin.com/in/ruby-474067229',
  github: 'https://github.com/ruby9264',
  cv: `${import.meta.env.BASE_URL}Ruby-CV-2026.pdf`,
} as const

/** Consistent address for visible labels and email actions. */
export const emailAddress = () => `${PROFILE.email.user}@${PROFILE.email.domain}`

/** §S01 — "final copy, use verbatim". */
export const HERO = {
  kicker: "HELLO, I'M",
  name: 'RUBY',
  role: 'Business & Systems Analysis • Project Management',
  lead: 'Connecting business needs, information systems and practical digital solutions.',
  availability: 'Open to internships, junior analyst roles, project support and collaborative projects.',
  primaryCta: 'View project work',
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
