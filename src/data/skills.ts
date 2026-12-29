/** Named tools use local brand SVGs; general capabilities use category glyphs. */

export type SkillIconName =
  | 'pen'
  | 'frame'
  | 'flow'
  | 'grid'
  | 'code'
  | 'terminal'
  | 'database'
  | 'search'
  | 'chart'
  | 'doc'
  | 'people'
  | 'box'

export type Skill = { name: string; icon: SkillIconName; logo?: string }
export type SkillTab = { id: string; label: string; items: Skill[] }

export const SKILL_TABS: SkillTab[] = [
  {
    id: 'business',
    label: 'Business Analysis',
    items: [
      { name: 'Requirements Gathering', icon: 'search' },
      { name: 'Stakeholder Analysis', icon: 'people' },
      { name: 'System Analysis / SSM', icon: 'flow' },
      { name: 'Process Modelling', icon: 'flow' },
      { name: 'Business Documentation', icon: 'doc' },
      { name: 'SWOT Analysis', icon: 'chart' },
      { name: 'Competitive Analysis', icon: 'search' },
    ],
  },
  {
    id: 'projects',
    label: 'Project Management',
    items: [
      { name: 'Project Planning', icon: 'doc' },
      { name: 'Workflow Organisation', icon: 'flow' },
      { name: 'Process Documentation', icon: 'doc' },
      { name: 'Stakeholder Communication', icon: 'people' },
    ],
  },
  {
    id: 'design',
    label: 'Design',
    items: [
      { name: 'Figma', icon: 'pen', logo: 'figma' },
      { name: 'Canva', icon: 'pen', logo: 'canva' },
      { name: 'Wireframing', icon: 'frame' },
      { name: 'Prototyping', icon: 'frame' },
      { name: 'Design Systems', icon: 'grid' },
      { name: 'Information Architecture', icon: 'flow' },
      { name: 'User Flows', icon: 'flow' },
      { name: 'Visual Design', icon: 'pen' },
    ],
  },
  {
    id: 'code',
    label: 'Code',
    items: [
      { name: 'HTML', icon: 'code', logo: 'html-5' },
      { name: 'CSS', icon: 'code', logo: 'css-3' },
      { name: 'JavaScript', icon: 'code', logo: 'javascript' },
      { name: 'Responsive Web Design', icon: 'grid' },
      { name: 'Python (basics)', icon: 'terminal', logo: 'python' },
      { name: 'Kotlin (basics)', icon: 'terminal', logo: 'kotlin-icon' },
      { name: 'MySQL', icon: 'database', logo: 'mysql-icon' },
      { name: 'PHP (native)', icon: 'code', logo: 'php' },
      { name: 'AI-Assisted Development', icon: 'terminal' },
    ],
  },
  {
    id: 'research',
    label: 'Research',
    items: [
      { name: 'Requirement Gathering', icon: 'search' },
      { name: 'Competitive Analysis', icon: 'chart' },
      { name: 'SWOT Analysis', icon: 'chart' },
      { name: 'User Personas', icon: 'people' },
      { name: 'Usability Testing', icon: 'search' },
      { name: 'Process Documentation', icon: 'doc' },
      { name: 'Content Strategy', icon: 'doc' },
      { name: 'Surveys & Interviews', icon: 'people' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    items: [
      { name: 'Microsoft Office', icon: 'box', logo: 'microsoft-icon' },
      { name: 'Google Workspace', icon: 'box', logo: 'google-icon' },
      { name: 'MySQL Workbench', icon: 'database', logo: 'mysql-icon' },
      { name: 'Draw.io / Diagramming', icon: 'flow', logo: 'diagramsdotnet' },
    ],
  },
  {
    id: 'analytics',
    label: 'Analytics · Learning',
    items: [
      { name: 'Power BI Fundamentals', icon: 'chart', logo: 'microsoft-power-bi' },
      { name: 'Data Interpretation (developing)', icon: 'search' },
      { name: 'Data Visualisation (developing)', icon: 'chart' },
    ],
  },
]

export const SKILLS_INTRO = 'Skills applied across academic systems projects, research and client support. My focus is requirements, processes and practical project delivery; analytics remains a developing capability.'
export const SKILLS_PANEL_TITLE = 'Skills & tools'
