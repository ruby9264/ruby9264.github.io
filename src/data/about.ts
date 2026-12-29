export const ABOUT = {
  heading: 'Business questions. Human solutions.',
  panelTitle: 'about.txt',
  body: [
    'I’m Ruby, a final-year Business Computing & Information Systems student in Yangon. I bridge business requirements, research, technology and digital product development.',
    'My experience spans requirements gathering, stakeholder analysis, UX research, process documentation and web development. I enjoy turning a complex problem into something people can understand, use and build on.',
    'My career direction is business and systems analysis and project management, with developing interests in data analysis and functional consulting. I’m building my analytics skills through Power BI training and self-directed learning. Alongside this focus, I tutor and explore UI/UX and ICT education.',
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
