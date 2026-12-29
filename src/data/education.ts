import type { EvidenceLink } from './links'

export type EducationEntry = {
  status: 'IN PROGRESS' | 'COMPLETE'
  title: string
  /** Optional second title line, e.g. the diploma's subject. */
  subtitle?: string
  institution: string
  dates: string
  links: EvidenceLink[]
}

export const EDUCATION: EducationEntry[] = [
  {
    status: 'IN PROGRESS',
    title: 'BSc (Hons) Business Computing & Information Systems',
    institution: 'University of Lancashire — Strategy First International College',
    dates: '2026 · Final year · expected early 2027',
    links: [{ label: 'View', href: '/media/sample-evidence.svg', sample: true }],
  },
  {
    status: 'IN PROGRESS',
    title: 'Postgraduate Diploma in Computer Science (WEBTS)',
    institution: 'Yangon University',
    dates: '2026 – expected late 2027 / early 2028',
    // Replace this sample with your diploma or enrolment evidence when available.
    links: [{ label: 'View diploma', href: '/media/sample-evidence.svg', sample: true }],
  },
  {
    status: 'COMPLETE',
    title: 'NCC Level 5 Advanced Diploma',
    subtitle: 'Computing with Business Management',
    institution: 'NMA College, Faculty of Information Technology',
    dates: '2024 – 2025',
    links: [{ label: 'View diploma', href: '/media/ncc_lvl5_bit.pdf' }],
  },
  {
    status: 'COMPLETE',
    title: 'NCC Level 4 Diploma',
    subtitle: 'Computing with Business Management',
    institution: 'NMA College, Faculty of Information Technology',
    dates: '2023 – 2024',
    links: [{ label: 'View diploma', href: '/media/ncc_lvl4_bit.pdf' }],
  },
  {
    status: 'COMPLETE',
    title: 'BA English',
    institution: 'East Yangon University',
    dates: '2022 – 2025',
    links: [{ label: 'View degree', href: '/media/r-eyu-ba-english.pdf' }],
  },
  {
    status: 'COMPLETE',
    title: 'Basic Education Highschool Graduation',
    institution: 'No (2) BEHS, Botahtaung',
    dates: '2009 - 2020',
    links: [{ label: 'View graduation', href: '/media/ruby-matriculation.pdf' }],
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
    links: [{ label: 'View certificate', href: '/media/AiBusinesscerti.jpg' }],
  },
  {
    name: 'Essential Skills for Business Careers',
    provider: 'Strategy First International College',
    year: '2026',
    links: [{ label: 'View certificate', href: '/media/CSR-certificate-Ruby.pdf' }],
  },
  { name: 'International Trade Basic Course', provider: 'Trade Training Institute', year: '2026', links: [{ label: 'View certificate', href: '/media/TTI.jpg' }] },
  {
    name: 'Power BI for Business Intelligence',
    provider: 'WaiLin',
    year: '2026',
    links: [{ label: 'View certificate', href: '/media/RUBY_PowerBI.pdf' }],
  },
  { name: 'Crash Course: AI & Machine Learning', provider: 'VIT Chennai, India', year: '2024', links: [{ label: 'View certificate', href: '/media/AI-ML-ruby.jpg' }] },
  {
    name: 'Crash Course: Embedded Systems & IoT Design',
    provider: 'VIT Chennai, India',
    year: '2024',
    links: [{ label: 'View certificate', href: '/media/Es&IOTDesign.jpg' }],
  },
  { name: 'Youth Leadership & Wellbeing Program', provider: 'Art of Living Myanmar', year: '2023', links: [{ label: 'View certificate', href: '/media/ydtp.jpg' }] },
]

export const EDUCATION_HEADING = 'Education'
export const CERTIFICATIONS_HEADING = 'Selected training & certifications'
