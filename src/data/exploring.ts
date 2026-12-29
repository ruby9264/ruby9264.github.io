import type { EvidenceLink } from './links'

export type ExploringIconName = 'design' | 'primary-ict' | 'igcse'
export type ExploringCard = { title: string; line: string; icon: ExploringIconName; links: EvidenceLink[] }
export const EXPLORING_HEADING = 'Beyond my core focus'
export const EXPLORING_INTRO = 'Alongside business and systems analysis and project management, I’m exploring how design and education can make technology easier to understand and use.'
export const EXPLORING: ExploringCard[] = [
  {
    title: 'UI/UX & human-centred design',
    icon: 'design',
    line: 'Continuing to explore user research, accessible interfaces and prototyping, building on my academic design projects.',
    links: [{ label: 'View portfolios', href: 'https://www.behance.net/eviemoon1' }],
  },
  {
    title: 'Primary ICT education',
    icon: 'primary-ict',
    line: 'Interested in guiding primary learners in digital literacy and ICT within IB and other international programmes. Exploring this pathway through my tutoring experience.',
    // Replace the sample href with /media/your-primary-ict-portfolio.pdf and remove sample: true.
    links: [{ label: 'About it', href: '/media/sample-evidence.svg', sample: true }],
  },
  {
    title: 'IGCSE ICT & Business education',
    icon: 'igcse',
    line: 'Exploring opportunities to support learners in ICT and Business at IGCSE level, connecting technology and business concepts with practical examples.',
    // Replace the sample href with /media/your-igcse-portfolio.pdf and remove sample: true.
    links: [{ label: 'About it', href: '/media/sample-evidence.svg', sample: true }],
  },
]
