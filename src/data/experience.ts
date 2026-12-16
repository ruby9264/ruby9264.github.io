

import type { EvidenceLink } from './links'

export type Station = {
  role: string
  organisation: string
  period: string
  mode: string
  /** Short label for the timeline marker. */
  year: string
  bullets: string[]
  links: EvidenceLink[]
}

export const EXPERIENCE: Station[] = [
  {
    role: 'Digital Media Management Volunteer',
    organisation: 'Art of Living Myanmar',
    period: '2023',
    year: '2023',
    mode: 'In-person & Remote',
    links: [{ label: 'View volunteering evidence', href: '/media/sample-evidence.svg', sample: true }],
    bullets: [
      'Supported campaign planning, digital content and multilingual audience communication',
      'Co-designed a structured content calendar and produced digital assets in Canva',
    ],
  },
  {
    role: 'Content Writer & Researcher Volunteer',
    organisation: 'Standfirst Institute',
    period: '2024',
    year: '2024',
    mode: 'Remote',
    links: [{ label: 'View research & writing', href: '/media/sample-evidence.svg', sample: true }],
    bullets: [
      'Produced 10+ research reports and business materials using structured multi-source research',
      'Communicated research findings through clear, audience-focused content',
    ],
  },
  {
    role: 'Virtual Assistant & Academic Guide',
    organisation: 'Private tutoring clients',
    period: 'Jan 2024 – 2026',
    year: '2024–26',
    mode: 'Online & In-person',
    links: [{ label: 'View workflow examples', href: '/media/sample-evidence.svg', sample: true }],
    bullets: [
      'Supported 10+ clients with research, academic workflows and digital tools',
      'Developed reusable research frameworks and templates to streamline workflows',
    ],
  },
  {
    role: 'Volunteer Coordinator',
    organisation: 'Green Go Environmental Initiative, NMA University',
    period: '2024',
    year: '2024',
    mode: 'In-person',
    links: [{ label: 'View campaign evidence', href: '/media/sample-evidence.svg', sample: true }],
    bullets: [
      'Coordinated 3 community environmental campaigns reaching 50+ student participants, handling logistics, stakeholder comms, and on-ground execution in a cross-functional team',
    ],
  },
]

export const EXPERIENCE_HEADING = 'Experience'
