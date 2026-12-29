import { useEffect } from 'react'
import { useReducedMotion } from './useReducedMotion'
import { getLenis } from './useLenis'

export function useScrollReveal(paused: boolean) {
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || paused) return
    const main = document.getElementById('main')
    if (!main) return
    let cancelled = false
    let dispose = () => {}
    const setup = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const context = gsap.context(() => {
        main.querySelectorAll<HTMLElement>('section').forEach((section) => {
          if (section.id === 'home' || section.classList.contains('sda-none')) return
          const elements = Array.from(section.querySelectorAll<HTMLElement>('h2, h3, p, .panel'))
            .filter((element) => !element.closest('.sda-none') && !element.parentElement?.closest('.panel'))
          elements.forEach((element, index) => {
            gsap.fromTo(element, { y: 28, opacity: 0 }, {
              y: 0, opacity: 1, duration: 0.85, delay: Math.min(index % 3 * 0.07, 0.14), ease: 'power3.out',
              scrollTrigger: { trigger: element, start: 'top 94%', once: true },
              clearProps: 'opacity,transform',
            })
          })
        })
      }, main)
      const lenis = getLenis()
      const update = () => ScrollTrigger.update()
      lenis?.on('scroll', update)
      const refresh = () => ScrollTrigger.refresh()
      const observer = new ResizeObserver(refresh)
      observer.observe(main)
      document.fonts.ready.then(() => { if (!cancelled && main.isConnected) refresh() })
      refresh()
      dispose = () => { observer.disconnect(); lenis?.off('scroll', update); context.revert() }
    }
    // Content stays readable if animation dependencies fail to load.
    setup().catch(() => dispose())
    return () => { cancelled = true; dispose() }
  }, [reduced, paused])
}
