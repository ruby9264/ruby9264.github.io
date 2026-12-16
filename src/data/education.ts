import type { EvidenceLink } from './links'

export type EducationSlot = {
  slot: string
  status: 'IN PROGRESS' | 'COMPLETE'
  title: string
  /** Optional second title line, e.g. the diploma's subject. */
  subtitle?: string
  institution: string
  dates: string
  links: EvidenceLink[]
  /** 0-100. Only the in-progress slot carries a bar. */
  progress?: number
}

export const EDUCATION: EducationSlot[] = [
  {
    slot: 'SAVE FILE 01',
    status: 'IN PROGRESS',
    title: 'BSc (Hons) Business Computing & Information Systems',
    institution: 'Strategy First College — University of Lancashire',
    dates: '2026 · Final year · expected early 2027',
    links: [{ label: 'View', href: '/media/sample-evidence.svg', sample: true }],
  },
  {
    slot: 'SAVE FILE 02',
    status: 'COMPLETE',
    title: 'NCC Level 5 Advanced Diploma',
    subtitle: 'Computing with Business Management',
    institution: 'NMA College, Faculty of Information Technology',
    dates: '2024 – 2025',
    links: [{ label: 'View diploma', href: '/media/ncc_lvl5_bit.pdf', sample: true }],
  },
  {
    slot: 'SAVE FILE 03',
    status: 'COMPLETE',
    title: 'NCC Level 4 Diploma',
    subtitle: 'Computing with Business Management',
    institution: 'NMA College, Faculty of Information Technology',
    dates: '2023 – 2024',
    links: [{ label: 'View diploma', href: '/media/ncc_lvl4_bit.pdf', sample: true }],
  },
  {
    slot: 'SAVE FILE 04',
    status: 'COMPLETE',
    title: 'BA English',
    institution: 'East Yangon University',
    dates: '2022 – 2025',
    links: [{ label: 'View degree', href: '/media/r-eyu-ba-english.pdf', sample: true }],
  },
  {
    slot: 'SAVE FILE 05',
    status: 'COMPLETE',
    title: 'Basic Education Highschool Graduation',
    institution: 'No (2) BEHS, Botahtaung',
    dates: '2009 - 2020',
    links: [{ label: 'View graduation', href: '/media/ruby-matriculation.pdf', sample: true }],
  },
]

export type Certification = {
  name: string
  provider: string
  year: string
  links: EvidenceLink[]
  /** §S07 — ongoing items get a pulsing moss dot. */
  ongoing?: boolean
}

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'AI-Powered Youth Entrepreneurship',
    provider: 'Strategy First International College',
    year: '2026',
    links: [{ label: 'View certificate', href: '/media/AiBusinesscerti.jpg', sample: true }],
  },
  {
    name: 'Essential Skills for Business Careers',
    provider: 'Strategy First International College',
    year: '2026',
    links: [{ label: 'View certificate', href: '/media/CSR-certificate-Ruby.pdf', sample: true }],
  },
  { name: 'International Trade Basic Course', provider: 'Trade Training Institute', year: '2026', links: [{ label: 'View certificate', href: '/media/TTI.jpg', sample: true }] },
  {
    name: 'Power BI for Business Intelligence',
    provider: 'WaiLin',
    year: '2026',
    links: [{ label: 'View certificate', href: '/media/RUBY-PowerBI.pdf', sample: true }],
  },
  { name: 'Crash Course: AI & Machine Learning', provider: 'VIT Chennai, India', year: '2024', links: [{ label: 'View certificate', href: '/media/AI-ML-ruby.jpg', sample: true }] },
  {
    name: 'Crash Course: Embedded Systems & IoT Design',
    provider: 'VIT Chennai, India',
    year: '2024',
    links: [{ label: 'View certificate', href: '/media/sample-evidence.svg', sample: true }],
  },
  { name: 'Youth Leadership & Wellbeing Program', provider: 'Art of Living Myanmar', year: '2023', links: [{ label: 'View certificate', href: '/media/Embedded System & IOT Design.jpg', sample: true }] },
]

export const EDUCATION_HEADING = 'Education & certifications'
export const CERTIFICATIONS_HEADING = 'Selected training & certifications'
