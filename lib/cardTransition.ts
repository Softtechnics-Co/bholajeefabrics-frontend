// Card click transition: clicked image center me expand hoti hai, baaki page dark ho jata hai,
// phir naya page reveal hota hai (CardTransitionOverlay layout me lagा hai).
import type { MouseEvent } from 'react'

export interface CardTransitionPayload {
  src: string
  rect: { top: number; left: number; width: number; height: number }
  radius: number
  href: string
  title?: string
}

type Listener = (p: CardTransitionPayload) => void
const listeners = new Set<Listener>()

export function onCardTransition(l: Listener) {
  listeners.add(l)
  return () => { listeners.delete(l) }
}

export function cardClick(e: MouseEvent<HTMLElement>, title?: string) {
  if (typeof window === 'undefined') return
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  if (listeners.size === 0) return

  const link = e.currentTarget.closest('a') as HTMLAnchorElement | null
  const href = link?.getAttribute('href')
  if (!link || !href || !href.startsWith('/')) return

  let img = e.currentTarget.querySelector('img') as HTMLImageElement | null
  if (!img) img = e.currentTarget.closest('[data-card]')?.querySelector('img') ?? null
  const src = img?.currentSrc || img?.src
  if (!img || !src) return // image nahi to normal navigation

  const r = img.getBoundingClientRect()
  if (r.width < 20 || r.height < 20) return
  const radius = parseFloat(getComputedStyle(img.parentElement || img).borderRadius) || 12

  // clicked card ko mark karo, baaki sab cards (door wale baad me) collapse + fade ho jayen
  const self = (e.currentTarget.closest('[data-card]') || link) as HTMLElement
  document.querySelectorAll<HTMLElement>('[data-card]').forEach((el) => {
    if (el === self) { el.setAttribute('data-ct-self', ''); return }
    const b = el.getBoundingClientRect()
    const dist = Math.hypot(b.left + b.width / 2 - (r.left + r.width / 2), b.top + b.height / 2 - (r.top + r.height / 2))
    el.style.setProperty('--ct-d', Math.min(dist / 2200, 0.3).toFixed(2) + 's')
  })
  document.documentElement.classList.add('ct-active')

  e.preventDefault()
  listeners.forEach((l) => l({
    src,
    rect: { top: r.top, left: r.left, width: r.width, height: r.height },
    radius,
    href,
    title,
  }))
}
