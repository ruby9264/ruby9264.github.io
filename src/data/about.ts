export const ABOUT = {
  heading: 'Business questions. Human solutions.',
  panelTitle: 'about.txt',
  body: [
    'I’m Ruby, a final-year Business Computing & Information Systems student in Yangon. I bridge business requirements, research, technology and digital product development.',
    'My experience spans requirements gathering, stakeholder analysis, UX research, process documentation and web development. I enjoy turning a complex problem into something people can understand, use and build on.',
    'I’m interested in business analysis, project management, strategy, data analytics and UI/UX. My analytics skills are still developing, supported by Power BI training and self-directed learning. Outside project work, I tutor, research and help people organise their workflows.',
  ],
} as const

export type ProcessStage = { number: string; stage: string; line: string }
export const PROCESS: ProcessStage[] = [
  { number: '01', stage: 'Understand', line: 'Listen to people. Clarify the business need and the constraints.' },
  { number: '02', stage: 'Analyse', line: 'Research the context. Map requirements, stakeholders and processes.' },
  { number: '03', stage: 'Develop', line: 'Compare options. Plan a practical solution and make it tangible.' },
  { number: '04', stage: 'Evaluate', line: 'Check against the original need. Reflect, test and improve.' },
]
export const PROCESS_HEADING = 'How I work'
