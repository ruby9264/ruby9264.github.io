import type { EvidenceLink } from './links'

/** Leave unpublished sections empty until you can support them with evidence. */
export type CaseStudy = {
  problem?: string
  research?: string
  analysis?: string
  solution?: string
  deliverables?: string
  evaluation?: string
  lessons?: string
}
export type ProjectTag = { label: string; href?: string }
export type Project = {
  id: string
  title: string
  subtitle: string
  tags: ProjectTag[]
  context: string
  overview: string
  cover?: string
  coverAlt?: string
  links: EvidenceLink[]
  caseStudy?: CaseStudy
}

export const PROJECTS: Project[] = [
  {
    id: 'expresstics',
    title: 'ExpressTics',
    cover: '/media/projects/expresstics.webp',
    coverAlt: 'Concept illustration of a bus, route map and digital booking ticket',
    subtitle: 'Bus booking · Final-year ISP',
    context: 'Final-year ISP · 2026',
    tags: [{ label: 'Digital Solutions' }, { label: 'System Development' }, { label: 'Business Computing' }],
    overview: 'My final-year ISP brings business computing into a practical digital platform. ExpressTics is a bus booking website, with a live application available to explore.',
    links: [
      { label: 'Explore live website', href: 'https://expresstics.wasmer.app/' },
      { label: 'View source code', href: 'https://github.com/ruby9264.png', sample: true },
      { label: 'View ISP report', href: 'https://github.com/ruby9264.png', sample: true },
      { label: 'View project demo', href: 'https://github.com/ruby9264.png', sample: true },
    ],
    caseStudy: {
      problem: 'Bus travel involves finding a route and organising a booking. ExpressTics focuses on bringing that journey into a digital service.',
      research: '',
      analysis: '',
      solution: 'A web application for exploring bus journeys and booking travel.',
      deliverables: 'A deployed ExpressTics application, developed as my final-year ISP.',
      evaluation: '',
      lessons: '',
    },
  },
  {
    id: 'ecofootprint',
    title: 'EcoFootPrint',
    cover: '/media/projects/ecofootprint.webp',
    coverAlt: 'Concept illustration of an eco-tourism landscape and mobile travel booking',
    subtitle: 'Digital eco-tourism platform',
    context: 'DEEP Ideation Hackathon · 2026',
    tags: [{ label: 'Business Analysis' }, { label: 'Market Research' }, { label: 'Strategy' }, { label: 'UI/UX' }],
    overview: 'Co-designed a digital eco-tourism platform addressing booking transparency and environmental preservation in Myanmar. The work connected business and stakeholder research with requirements, user flows and an interactive prototype.',
    links: [
      { label: 'View research prototype', href: 'https://www.figma.com/proto/6DM2osnEMw0IVMFPxTkUjI/EcoFootPrint?node-id=123-94&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1' },
      { label: 'Explore Figma prototype', href: 'https://www.figma.com/proto/6DM2osnEMw0IVMFPxTkUjI/EcoFootPrint?node-id=300-5885&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1' },
      { label: 'View project report', href: 'https://github.com/ruby9264.png', sample: true },
      { label: 'View achievement & media', href: 'https://github.com/ruby9264.png', sample: true },
    ],
    caseStudy: {
      problem: 'Tourism booking transparency and environmental preservation presented connected challenges for a digital eco-tourism service in Myanmar.',
      research: 'Used competitive analysis, surveys, interviews and stakeholder research, supported by secondary research.',
      analysis: 'Used SWOT analysis, personas and research findings to define requirements and map the end-to-end user journey.',
      solution: 'Co-designed a platform concept that connects traveller needs with clearer booking information and an eco-tourism focus.',
      deliverables: 'Requirements, user flows, a cohesive design system and interactive high-fidelity prototypes. Contributed front-end animation to the product.',
      evaluation: 'Conducted usability testing to check design decisions. Quantitative outcomes are not published here.',
      lessons: '',
    },
  },
  {
    id: 'infinitygames',
    title: 'InfinityGames',
    cover: '/media/projects/infinitygames.webp',
    coverAlt: 'Concept illustration of project tasks, milestones and stakeholder connections',
    subtitle: 'Project management dashboard',
    context: 'Information System Analysis Module · 2024–2025',
    tags: [{ label: 'Stakeholder Analysis' }, { label: 'Process Modelling' }, { label: 'Project Systems' }],
    overview: 'Analysed stakeholders, requirements and processes using system analysis and Soft Systems Methodology. Translated that analysis into business documentation, user flows and dashboard interface designs.',
    links: [
      { label: 'Explore Figma prototype', href: 'https://www.figma.com/proto/R4kJnmh78PqPtCZ7V0WG9G/Project-Management-Dashboard--Infinity-Games?node-id=0-3&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=0%3A3' },
      { label: 'View business analysis report', href: 'https://github.com/ruby9264.png', sample: true },
      { label: 'View process models', href: 'https://github.com/ruby9264.png', sample: true },
    ],
    caseStudy: {
      problem: 'Explore the requirements and processes behind a project management dashboard, making the system understandable to the people using it.',
      research: 'Examined stakeholders and user requirements as part of the Information System Analysis module.',
      analysis: 'Used system analysis and SSM, including a rich picture diagram, to connect stakeholder perspectives, requirements and processes.',
      solution: 'A dashboard concept with structured navigation, user flows and interface layouts informed by the analysis.',
      deliverables: 'Business documentation, requirements, process representations, user flows, wireframes and dashboard designs.',
      evaluation: '',
      lessons: '',
    },
  },
  {
    id: 'retail-social',
    title: 'Retail Camping & Social Media Platforms',
    cover: '/media/projects/retail-social.webp',
    coverAlt: 'Concept illustration of camping retail and social media websites connected to a database',
    subtitle: 'Responsive websites and database-backed systems',
    context: 'Web Development Modules · 2023–2026',
    tags: [{ label: 'Digital Solutions' }, { label: 'Web Development' }, { label: 'System Documentation' }],
    overview: 'Developed web systems using HTML, CSS, JavaScript, native PHP and MySQL, supported by requirements and system documentation.',
    links: [{ label: 'View live projects', href: 'https://github.com/ruby9264.png', sample: true }, { label: 'View source code', href: 'https://github.com/ruby9264.png', sample: true }, { label: 'View project documentation', href: 'https://github.com/ruby9264.png', sample: true }],
    caseStudy: {
      problem: 'Translate retail and social media platform requirements into usable web interfaces and supporting data systems.',
      research: '',
      analysis: 'Documented user requirements and modelled system behaviour and data flows.',
      solution: 'Responsive web interfaces with native PHP and MySQL used for database-backed functionality.',
      deliverables: 'Web implementations, requirements, use-case diagrams, data flow diagrams and EERDs.',
      evaluation: '',
      lessons: '',
    },
  },
  {
    id: 'relational-databases',
    title: 'Relational Database Designs',
    cover: '/media/projects/relational-databases.webp',
    coverAlt: 'Concept illustration of relational tables, keys and a connected database',
    subtitle: 'Business requirements translated into structured data',
    context: 'Database Modules · 2024–2026',
    tags: [{ label: 'Information Management' }, { label: 'SQL' }, { label: 'Data Modelling' }],
    overview: 'Designed normalised relational schemas across business scenarios including rental, recruitment, booking, transport and supply. Connected business requirements, stakeholder analysis and database modelling.',
    links: [{ label: 'View database models', href: 'https://github.com/ruby9264.png', sample: true }, { label: 'View SQL & source code', href: 'https://github.com/ruby9264.png', sample: true }, { label: 'View system documentation', href: 'https://github.com/ruby9264.png', sample: true }],
    caseStudy: {
      problem: 'Represent different business activities as consistent, maintainable relational data structures.',
      research: '',
      analysis: 'Produced stakeholder analysis, system requirements and use-case diagrams, then modelled entities and relationships using EERDs.',
      solution: 'Normalised 3NF schemas implemented in MySQL with create, read, update and delete operations.',
      deliverables: 'EERDs, relational schemas, SQL implementations and supporting requirements documentation.',
      evaluation: '',
      lessons: '',
    },
  },
]

export const WORK_HEADING = 'Selected project work'
export const WORK_INTRO = 'Academic and collaborative projects connecting business needs with system design, research and implementation. Each case study brings together the problem, analysis and deliverables.'
export const OPEN_CASE_STUDY = 'Open case study'
export const CASE_STUDY_SECTIONS: Array<{ key: keyof CaseStudy; heading: string }> = [
  { key: 'problem', heading: 'Business problem' },
  { key: 'research', heading: 'Research' },
  { key: 'analysis', heading: 'Analysis' },
  { key: 'solution', heading: 'Proposed solution' },
  { key: 'deliverables', heading: 'Deliverables' },
  { key: 'evaluation', heading: 'Evaluation' },
  { key: 'lessons', heading: 'Lessons learned' },
]
