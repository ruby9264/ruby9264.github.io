import { Section } from '@/components/layout/Section'
import { Panel } from '@/components/pixel/Panel'
import { EvidenceLinks } from './EvidenceLinks'
import { ExploringIcon } from './ExploringIcon'
import { EXPLORING, EXPLORING_HEADING, EXPLORING_INTRO } from '@/data/exploring'

/** Related interests, kept distinct from the primary analyst and project focus. */
export function S09Exploring() {
  return (
    <Section id="exploring" title={EXPLORING_HEADING}>
      <p className="mb-8 max-w-measure text-lead text-[color:var(--ink-soft)]">{EXPLORING_INTRO}</p>
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {EXPLORING.map((card) => (
          <li key={card.title}>
            <Panel className="flex h-full flex-col">
              <div className="flex items-start gap-3">
                <ExploringIcon name={card.icon} />
                <h3 className="min-w-0 font-ui text-h3 font-bold">{card.title}</h3>
              </div>
              <p className="mt-3 text-[color:var(--ink-soft)]">{card.line}</p>
              <div className="mt-auto pt-2">
                <EvidenceLinks links={card.links} />
              </div>
            </Panel>
          </li>
        ))}
      </ul>
    </Section>
  )
}
