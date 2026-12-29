import { useEffect, useState } from 'react'
import { cx } from '@/lib/cx'
import { Container } from '@/components/layout/Container'
import { PixelButton } from '@/components/pixel/PixelButton'
import { GlyphChevronDown } from '@/components/pixel/PixelGlyph'
import { IconDoc } from '@/components/pixel/NavIcons'
import { Stardust } from './Stardust'
import { HERO, PROFILE } from '@/data/profile'
import { CV_AVAILABLE } from '@/data/site'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { scrollToId } from '@/hooks/useLenis'

export function S01Hero() {
  const reducedMotion = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)

  // §S01 edge case: the scroll hint hides once past 100px.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="sda-none relative flex min-h-[100dvh] items-center overflow-hidden pt-24 pb-16"
    >
      <Stardust />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Portrait follows the introduction on mobile and sits alongside it on desktop. */}
          <div className="hero-visual order-1 lg:order-2 lg:col-span-6">
            <figure className="hero-portrait">
              <img
                src={`${import.meta.env.BASE_URL}media/ruby-anime-portrait-square.webp`}
                alt="Illustrated portrait of Ruby against a painterly teal and sage background with subtle gold stardust"
                width={1254}
                height={1254}
                fetchPriority="high"
                decoding="async"
              />
            </figure>
          </div>

          {/* ---- text ---- */}
          <div className="hero-copy order-2 lg:order-1 lg:col-span-6">
            <p className={cx('hud text-[color:var(--ink-mute)]', !reducedMotion && 'hero-step')}>
              {HERO.kicker}
            </p>

            <h1
              id="home-title"
              className="mt-4 font-display text-display font-bold tracking-[0.04em]"
            >
              {reducedMotion ? (
                HERO.name
              ) : (
                <>
                  {/* Character-by-character reveal in steps(), 500ms total. */}
                  <span aria-hidden="true">
                    {HERO.name.split('').map((char, i) => (
                      <span
                        key={i}
                        className="hero-char"
                        style={{ animationDelay: `${600 + i * 100}ms` }}
                      >
                        {char}
                      </span>
                    ))}
                  </span>
                  <span className="sr-only">{HERO.name}</span>
                </>
              )}
            </h1>

            <p
              className={cx(
                'mt-4 font-ui text-h3 font-bold text-[color:var(--ink-soft)]',
                !reducedMotion && 'hero-step',
              )}
              style={!reducedMotion ? { animationDelay: '1100ms' } : undefined}
            >
              {HERO.role}
            </p>

            <p
              className={cx(
                'mt-6 max-w-measure text-lead text-[color:var(--ink-soft)]',
                !reducedMotion && 'hero-step',
              )}
              style={!reducedMotion ? { animationDelay: '1150ms' } : undefined}
            >
              {HERO.lead}
            </p>

            <p className="mt-6 border-l-4 border-[color:var(--brand)] pl-4 font-ui text-small font-semibold text-[color:var(--ink)]">{HERO.availability}</p>

            <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <PixelButton
                tone="accent"
                onClick={() => scrollToId('work')}
                className={cx('w-full sm:w-auto', !reducedMotion && 'hero-pop')}
              >
                {HERO.primaryCta}
              </PixelButton>

              {/* §S01 edge case: no CV means a disabled button with a
                  "coming soon" tooltip, never a link that 404s. */}
              {CV_AVAILABLE ? (
                <PixelButton
                  href={PROFILE.cv}
                  tone="secondary"
                  download
                  icon={<IconDoc />}
                  className={cx('w-full sm:w-auto', !reducedMotion && 'hero-pop')}
                >
                  {HERO.secondaryCta}
                </PixelButton>
              ) : (
                <PixelButton
                  tone="secondary"
                  disabled
                  icon={<IconDoc />}
                  title={HERO.cvMissingHint}
                  className={cx('w-full sm:w-auto', !reducedMotion && 'hero-pop')}
                >
                  {HERO.secondaryCta}
                </PixelButton>
              )}
            </div>

            <p
              className={cx(
                'mt-12 flex items-center gap-3 font-ui text-label uppercase tracking-[0.08em] text-[color:var(--ink-mute)]',
                'transition-opacity duration-150 ease-steps-4',
                scrolled && 'invisible opacity-0',
              )}
              aria-hidden={scrolled || undefined}
            >
              <GlyphChevronDown className={cx(!reducedMotion && 'chevron-bob')} />
              {HERO.scrollHint}
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
