import { Section } from '@/components/layout/Section'
import { Panel } from '@/components/pixel/Panel'
import { GlyphMedal } from '@/components/pixel/SkillIcons'
import { EvidenceLinks } from './EvidenceLinks'
import {
  CERTIFICATIONS,
  CERTIFICATIONS_HEADING,
  EDUCATION,
  EDUCATION_HEADING,
  type EducationEntry,
} from '@/data/education'

/** Education and selected training, with evidence previews when available. */
export function S07Education() {
  return (
    <Section id="education" title={EDUCATION_HEADING}>
      <ol className="flex flex-col gap-8">
        {EDUCATION.map((entry) => (
          <li key={entry.title}>
            <EducationCard entry={entry} />
          </li>
        ))}
      </ol>

      <h3 className="mt-24 font-ui text-h3 font-bold">{CERTIFICATIONS_HEADING}</h3>
      <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {CERTIFICATIONS.map((cert) => (
          <li key={cert.name}>
            {/* §S07 edge case: a min-height keeps the grid even when names
                wrap to different line counts. */}
            <Panel className="flex h-full min-h-[140px] gap-4">
              <span aria-hidden="true" className="mt-1 flex-none text-[color:var(--brand)]">
                <GlyphMedal />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-4">
                  <h4 className="font-ui text-body font-semibold text-balance">{cert.name}</h4>
                  <span className="hud flex-none border-2 border-[color:var(--line)] bg-[color:var(--bg-sunken)] px-2 py-1 text-[color:var(--ink-soft)]">
                    {cert.year.split(' — ')[0]}
                  </span>
                </div>

                <p className="mt-2 text-small text-balance text-[color:var(--ink-mute)]">
                  {cert.provider}
                </p>

                {cert.ongoing ? (
                  <p className="mt-3 flex items-center gap-2 text-small text-[color:var(--ink-soft)]">
                    <span
                      aria-hidden="true"
                      className="dot-pulse block h-1 w-1 flex-none bg-[color:var(--brand)]"
                    />
                    Ongoing
                  </p>
                ) : null}
                <EvidenceLinks links={cert.links} />
              </div>
            </Panel>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function EducationCard({ entry }: { entry: EducationEntry }) {
  return (
    <Panel>
      <p className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-small font-semibold text-[color:var(--ink-soft)]">
        <span>{entry.dates}</span>
        {entry.status === 'IN PROGRESS' ? <span className="rounded-full bg-[color:var(--bg-sunken)] px-3 py-1">In progress</span> : null}
      </p>
      <h3 className="font-ui text-h3 font-bold">{entry.title}</h3>
      {entry.subtitle ? (
        <p className="mt-1 font-ui text-body text-[color:var(--ink-soft)]">{entry.subtitle}</p>
      ) : null}
      <p className="mt-3 text-[color:var(--ink-soft)]">{entry.institution}</p>
      <EvidenceLinks links={entry.links} />
    </Panel>
  )
}
