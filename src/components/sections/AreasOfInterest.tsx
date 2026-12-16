import { Section } from '@/components/layout/Section'
import { Panel } from '@/components/pixel/Panel'
import { SKILL_ICONS } from '@/components/pixel/SkillIcons'
import { INTERESTS, INTERESTS_HEADING, INTERESTS_INTRO } from '@/data/interests'

export function AreasOfInterest() {
  return (
    <Section id="interests" title={INTERESTS_HEADING}>
      <p className="mb-8 max-w-measure text-lead text-[color:var(--ink-soft)]">{INTERESTS_INTRO}</p>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {INTERESTS.map((interest) => {
          const Icon = SKILL_ICONS[interest.icon]
          return (
            <li key={interest.title}>
              <Panel className="flex h-full flex-col items-start">
                <span aria-hidden="true" className="mb-4 text-[color:var(--brand)]"><Icon /></span>
                <h3 className="font-ui text-h3 font-bold">{interest.title}</h3>
                <p className="mt-3 mb-6 text-[color:var(--ink-soft)]">{interest.description}</p>
                <p className="mt-auto border-t-2 border-[color:var(--line)] pt-3 text-small text-[color:var(--ink-mute)]">{interest.status}</p>
              </Panel>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
