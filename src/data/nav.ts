

export type NavItem = {
  /** Matches the section's DOM id, and the URL hash. */
  id: string
  /** Nav bar and dock label. Sentence case per §13. */
  label: string
  /** Section this maps to in §6, for reference while the sections get built. */
  section: string
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', section: 'S01' },
  { id: 'about', label: 'About', section: 'S03' },
  { id: 'skills', label: 'Skills', section: 'S04' },
  { id: 'work', label: 'Project work', section: 'S06' },
  { id: 'contact', label: 'Contact', section: 'S10' },
]

export const NAV_IDS = NAV_ITEMS.map((item) => item.id)
