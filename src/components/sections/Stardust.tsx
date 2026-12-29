import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

type Star = { x: number; y: number; vx: number; vy: number; size: number; phase: number }

/** Decorative canvas; the section receives pointer events so links and touch scrolling keep working. */
export function Stardust() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const canvas = ref.current!
    const section = canvas.parentElement!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let width = 0, height = 0, frame = 0, tick = 0, last = 0
    let visible = true
    let stars: Star[] = []
    let pointer = { x: -999, y: -999 }
    let colours = ['#906310', '#2f6b5e']
    const palette = () => {
      const style = getComputedStyle(section)
      colours = [style.getPropertyValue('--accent').trim(), style.getPropertyValue('--brand').trim()]
    }
    const draw = (time: number) => {
      frame = 0
      const delta = Math.min((time - (last || time)) / 16.67, 2)
      last = time
      tick += delta
      ctx.clearRect(0, 0, width, height)
      stars.forEach((star, i) => {
        const dx = star.x - pointer.x, dy = star.y - pointer.y
        const distance = Math.hypot(dx, dy)
        if (!reduced) {
          if (distance > 0 && distance < 130) {
            const force = (1 - distance / 130) * 0.7
            star.vx += dx / distance * force
            star.vy += dy / distance * force
          }
          star.vx *= 0.96; star.vy *= 0.96
          star.x = (star.x + (star.vx + 0.09) * delta + width) % width
          star.y = (star.y + (star.vy - 0.06) * delta + height) % height
        }
        const alpha = 0.25 + (Math.sin(tick * 0.016 + star.phase) + 1) * 0.17
        ctx.globalAlpha = alpha
        ctx.fillStyle = colours[i % 2]
        ctx.beginPath(); ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2); ctx.fill()
        if (distance < 145 && !reduced) {
          ctx.globalAlpha = (1 - distance / 145) * 0.22
          ctx.strokeStyle = colours[0]
          ctx.lineWidth = 0.6
          ctx.beginPath(); ctx.moveTo(star.x, star.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke()
        }
      })
      ctx.globalAlpha = 1
      if (!reduced && visible && !document.hidden) frame = requestAnimationFrame(draw)
    }
    const start = () => { if (!frame) { last = 0; frame = requestAnimationFrame(draw) } }
    const resize = () => {
      width = section.clientWidth; height = section.clientHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      stars = Array.from({ length: Math.min(140, Math.max(32, Math.floor(width * height / 8500))) }, () => ({
        x: Math.random() * width, y: Math.random() * height, vx: 0, vy: 0,
        size: Math.random() * 1.6 + 0.6, phase: Math.random() * Math.PI * 2,
      }))
      palette(); start()
    }
    const move = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }
    }
    const leave = () => { pointer = { x: -999, y: -999 } }
    const burst = (event: PointerEvent) => {
      move(event)
      if (reduced) return
      stars.forEach((star) => {
        const dx = star.x - pointer.x, dy = star.y - pointer.y, distance = Math.hypot(dx, dy)
        if (distance && distance < 220) { star.vx += dx / distance * 4; star.vy += dy / distance * 4 }
      })
    }
    const visibility = () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0 } else if (visible) start() }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start(); else { cancelAnimationFrame(frame); frame = 0 }
    })
    const size = new ResizeObserver(resize)
    const theme = new MutationObserver(() => { palette(); start() })
    size.observe(section); intersection.observe(section)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    section.addEventListener('pointermove', move, { passive: true })
    section.addEventListener('pointerleave', leave)
    section.addEventListener('pointerdown', burst, { passive: true })
    document.addEventListener('visibilitychange', visibility)
    return () => {
      cancelAnimationFrame(frame); size.disconnect(); intersection.disconnect(); theme.disconnect()
      section.removeEventListener('pointermove', move); section.removeEventListener('pointerleave', leave)
      section.removeEventListener('pointerdown', burst); document.removeEventListener('visibilitychange', visibility)
    }
  }, [reduced])
  return <canvas ref={ref} aria-hidden="true" className="stardust" />
}
