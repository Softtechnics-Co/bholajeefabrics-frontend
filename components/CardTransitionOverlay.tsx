'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { onCardTransition, CardTransitionPayload } from '@/lib/cardTransition'

// start  : clicked image apni jagah par (baaki cards collapse ho rahe hain)
// expand : image screen ke center me bade panel me
// land   : naye page ki image ki jagah par slide (shared-element)
// fade   : backdrop fade-out, naya page reveal
type Stage = 'idle' | 'start' | 'expand' | 'land' | 'fade'
type Rect = { top: number; left: number; width: number; height: number }

const EASE = 'cubic-bezier(.76,0,.24,1)'

export default function CardTransitionOverlay() {
  const router = useRouter()
  const pathname = usePathname()
  const [data, setData] = useState<CardTransitionPayload | null>(null)
  const [stage, setStage] = useState<Stage>('idle')
  const [land, setLand] = useState<Rect | null>(null)
  const startPath = useRef<string | null>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  const later = (fn: () => void, ms: number) => { timers.current.push(setTimeout(fn, ms)) }

  const reset = useCallback(() => {
    clear()
    setStage('idle'); setData(null); setLand(null); startPath.current = null
    const html = document.documentElement
    html.classList.remove('ct-active', 'ct-reveal')
    document.querySelectorAll('[data-ct-self]').forEach((el) => el.removeAttribute('data-ct-self'))
  }, [])

  // card click -> collapse others, expand, navigate
  useEffect(() => onCardTransition((p) => {
    clear()
    startPath.current = window.location.pathname
    setData(p); setLand(null); setStage('start')
    requestAnimationFrame(() => requestAnimationFrame(() => setStage('expand')))
    later(() => router.push(p.href), 700)
    later(reset, 8000) // safety: navigation fail ho to sab wapas normal
  }), [router, reset])

  // naya page aa gaya -> image ko naye page ki image par land karao, phir reveal
  useEffect(() => {
    if (stage !== 'expand' || !startPath.current || pathname === startPath.current) return
    clear()
    document.documentElement.classList.remove('ct-active') // naye page ke cards normal rahen

    let tries = 0
    const reveal = (hasTarget: boolean) => {
      document.documentElement.classList.add('ct-reveal')
      setStage('fade')
      later(reset, hasTarget ? 1500 : 1200)
    }
    const find = () => {
      const el = (Array.from(document.querySelectorAll('[data-ct-target]')) as HTMLElement[])
        .find((n) => n.getBoundingClientRect().width > 40)
      if (el) {
        window.scrollTo(0, 0)
        const r = el.getBoundingClientRect()
        setLand({ top: r.top, left: r.left, width: r.width, height: r.height })
        setStage('land')
        later(() => reveal(true), 800)
        return
      }
      if (++tries < 24) later(find, 50)
      else later(() => reveal(false), 100)
    }
    later(find, 200)
  }, [pathname, stage, reset])

  if (!data || stage === 'idle') return null

  const vw = window.innerWidth
  const vh = window.innerHeight
  const w = Math.min(440, vw - 48)
  const h = Math.min(vh * 0.74, w * 1.5)
  const center: Rect = { top: (vh - h) / 2 - 16, left: (vw - w) / 2, width: w, height: h }

  const landed = land !== null && (stage === 'land' || stage === 'fade')
  const cur: Rect = stage === 'start' ? data.rect : landed ? land! : center
  const radius = stage === 'start' ? data.radius : landed ? 12 : 18
  const fading = stage === 'fade'
  const cloneOpacity = fading ? 0 : 1
  const cloneDelay = fading && landed ? 400 : 0

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 10000, pointerEvents: fading ? 'none' : 'auto' }}>
      {/* dark backdrop */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 40%, #4A3266 0%, #2A1A3D 60%, #1B1028 100%)',
        opacity: stage === 'start' || fading ? 0 : 1,
        transition: `opacity ${fading ? 800 : 500}ms ease`,
      }} />

      {/* the card image — card se center, center se naye page ki image tak */}
      <div style={{
        position: 'absolute',
        top: cur.top, left: cur.left, width: cur.width, height: cur.height,
        borderRadius: radius,
        overflow: 'hidden',
        boxShadow: landed ? 'none' : '0 30px 80px rgba(10,4,20,.55)',
        opacity: cloneOpacity,
        transform: fading && !landed ? 'scale(1.05)' : 'none',
        transition: `top 700ms ${EASE}, left 700ms ${EASE}, width 700ms ${EASE}, height 700ms ${EASE}, border-radius 700ms ${EASE}, box-shadow 500ms ease, opacity 450ms ease ${cloneDelay}ms, transform 800ms ease`,
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={data.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>

      {/* title */}
      {data.title && (
        <div style={{
          position: 'absolute', left: 0, right: 0, top: center.top + center.height + 22,
          textAlign: 'center', color: '#fff', padding: '0 24px',
          fontSize: 'clamp(18px, 4vw, 28px)', fontWeight: 600, letterSpacing: '0.04em',
          opacity: stage === 'expand' ? 1 : 0,
          transform: stage === 'expand' ? 'none' : 'translateY(10px)',
          transition: stage === 'expand' ? 'opacity 500ms ease 450ms, transform 500ms ease 450ms' : 'opacity 250ms ease, transform 250ms ease',
        }}>
          {data.title}
        </div>
      )}
    </div>
  )
}
