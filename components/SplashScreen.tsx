'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Cinzel, Great_Vibes } from 'next/font/google'
import Particles from '@/components/reactbits/Particles'
import SplitText from '@/components/reactbits/SplitText'
import GradientText from '@/components/reactbits/GradientText'
import ShinyText from '@/components/reactbits/ShinyText'
import Aurora from '@/components/reactbits/Aurora'
import BlurText from '@/components/reactbits/BlurText'

const cinzel = Cinzel({ subsets: ['latin'], weight: ['600', '700'] })
const vibes  = Great_Vibes({ subsets: ['latin'], weight: '400' })

const GOLDS = ['#EDE7FA', '#B98FD1', '#D8C2EC', '#ffffff']

export default function SplashScreen({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving]   = useState(false)
  const [showWord, setShowWord] = useState(false)
  const [showFab, setShowFab]   = useState(false)
  const [showCredit, setShowCredit] = useState(false)
  const [showTag, setShowTag]   = useState(false)
  const doneRef = useRef(false)

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    setLeaving(true)
    setTimeout(onDone, 800)
  }, [onDone])

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const t = [
      setTimeout(() => setShowWord(true), 1000),
      setTimeout(() => setShowFab(true), 2700),
      setTimeout(() => setShowCredit(true), 900),
      setTimeout(() => setShowTag(true), 3700),
      setTimeout(finish, reduced ? 2500 : 6600),
    ]
    return () => t.forEach(clearTimeout)
  }, [finish])

  return (
    <div
      className="fixed inset-0 z-[9999] overflow-hidden flex items-center justify-center"
      style={{
        background: 'radial-gradient(ellipse at 50% 35%, #4A3266 0%, #2A1A3D 55%, #1B1028 100%)',
        opacity: leaving ? 0 : 1,
        transition: 'opacity 0.8s ease',
      }}
    >
      <style>{`
        @keyframes sp-smoke { 0%{transform:translate3d(-6%,2%,0) scale(1);opacity:0} 25%{opacity:.5} 100%{transform:translate3d(8%,-4%,0) scale(1.25);opacity:.25} }
        @keyframes sp-mark  { 0%{opacity:0;transform:scale(.55) translateY(14px);filter:blur(12px) brightness(2)} 60%{opacity:1} 100%{opacity:1;transform:none;filter:blur(0) brightness(1)} }
        @keyframes sp-beam  { 0%{opacity:0;transform:scaleX(0)} 35%{opacity:.9;transform:scaleX(1)} 100%{opacity:0;transform:scaleX(1.3)} }
        @keyframes sp-fab   { 0%{clip-path:inset(0 100% 0 0);filter:drop-shadow(0 0 16px #C58CF0) drop-shadow(0 0 34px #9B6FC0)} 45%{filter:drop-shadow(0 0 14px #D8A8F5) drop-shadow(0 0 28px #B98FD1)} 100%{clip-path:inset(0 0 0 0);filter:drop-shadow(0 0 8px rgba(185,143,209,.55))} }
        @keyframes sp-glint { 0%{opacity:0;transform:translate(-50%,-50%) scale(0) rotate(0)} 40%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(20deg)} 100%{opacity:0;transform:translate(-50%,-50%) scale(.2) rotate(45deg)} }
        @keyframes sp-progress { from{transform:scaleX(0)} to{transform:scaleX(1)} }
        @keyframes sp-rise  { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:none} }
      `}</style>

      {/* smoke */}
      {[
        { l: '-10%', t: '55%', s: 60, d: 0.6 },
        { l: '45%',  t: '40%', s: 70, d: 1.4 },
        { l: '20%',  t: '65%', s: 55, d: 2.2 },
      ].map((m, i) => (
        <div key={i} className="absolute rounded-full pointer-events-none" style={{
          left: m.l, top: m.t, width: m.s + 'vmax', height: m.s * 0.5 + 'vmax',
          background: 'radial-gradient(closest-side, rgba(185,143,209,.22), transparent)',
          filter: 'blur(40px)', opacity: 0,
          animation: `sp-smoke 7s ease-in-out ${m.d}s forwards`,
        }} />
      ))}

      {/* React Bits — Aurora (soft gold glow) */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.5 }}>
        <Aurora colorStops={['#6E4C8C', '#B98FD1', '#3F2A56']} amplitude={0.9} blend={0.6} speed={0.6} />
      </div>

      {/* React Bits — Particles (gold dust) */}
      <div className="absolute inset-0 pointer-events-none">
        <Particles
          particleColors={GOLDS}
          particleCount={260}
          particleSpread={10}
          speed={0.12}
          particleBaseSize={90}
          alphaParticles
          glow={0.8}
          twinkle={0.6}
          drift="up"
          moveParticlesOnHover={false}
        />
      </div>

      {/* logo block */}
      <div className="relative flex flex-col items-center" style={{ marginTop: '-4vh' }}>
        {/* BJF mark */}
        <div style={{
          width: 'clamp(130px, 22vw, 250px)', position: 'relative',
          animation: 'sp-mark 1.1s cubic-bezier(.2,.8,.2,1) .3s both',
        }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/splash-mark.png" alt="BJF" className="w-full h-auto block"
            style={{ filter: 'drop-shadow(0 6px 10px rgba(20,8,35,.6)) drop-shadow(0 0 20px rgba(185,143,209,.5))' }} />
          <div style={{
            position: 'absolute', left: '88%', top: '22%', width: '90px', height: '90px',
            animation: 'sp-glint 1.3s ease-out 4.7s both', pointerEvents: 'none',
          }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: '2px', background: 'linear-gradient(90deg,transparent,#fff,transparent)' }} />
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: '2px', background: 'linear-gradient(180deg,transparent,#fff,transparent)' }} />
            <div style={{ position: 'absolute', inset: '30%', borderRadius: '50%', background: 'radial-gradient(#fff,rgba(216,194,236,.6) 40%,transparent 70%)' }} />
          </div>
        </div>

        {/* React Bits — SplitText: BHOLA JEE */}
        <div className="relative" style={{ marginTop: 'clamp(6px, 1.2vw, 14px)', minHeight: 'clamp(30px, 8vw, 72px)' }}>
          {showWord && (
            <>
              <div style={{
                position: 'absolute', left: '-20%', right: '-20%', top: '-6px', height: '2px',
                background: 'linear-gradient(90deg,transparent,rgba(237,231,250,.95),transparent)',
                boxShadow: '0 0 30px 8px rgba(185,143,209,.4)',
                animation: 'sp-beam 1.4s ease-out 1s both', pointerEvents: 'none',
              }} />
              <SplitText
                text="BHOLA JEE"
                tag="h1"
                splitType="chars"
                effect="flip"
                trigger="load"
                delay={70}
                duration={1}
                color="#EDE7FA"
                textAlign="center"
                className={`${cinzel.className} font-bold tracking-[0.1em] text-[clamp(26px,7.2vw,66px)] leading-[1.1] [text-shadow:0_3px_8px_rgba(20,8,35,.7),0_0_24px_rgba(185,143,209,.45)]`}
              />
            </>
          )}
        </div>

        {/* React Bits — GradientText: Fabrics */}
        <div style={{ minHeight: 'clamp(34px, 8vw, 78px)', marginTop: 'clamp(0px, .6vw, 6px)' }}>
          {showFab && (
            <div style={{ animation: 'sp-fab 1.3s ease-out both' }}>
              <GradientText
                colors={GOLDS}
                animationSpeed={6}
                className={vibes.className}
                style={{ fontSize: 'clamp(30px, 7.4vw, 70px)', lineHeight: 1.1 }}
              >
                Fabrics
              </GradientText>
            </div>
          )}
        </div>
      </div>

      {/* Tagline (BlurText) — logo block ke neeche */}
      <div className="absolute left-0 right-0 flex justify-center px-6 text-center" style={{ top: '67%' }}>
        {showTag && (
          <BlurText
            text="Men's Shalwar Kameez & Fine Suiting"
            animateBy="words"
            direction="bottom"
            delay={120}
            color="rgba(237,231,250,.9)"
            className="text-[11px] sm:text-sm uppercase tracking-[0.3em] justify-center"
          />
        )}
      </div>

      {/* Progress line */}
      <div className="absolute left-0 right-0 bottom-0 h-[2px]" style={{ background: 'rgba(185,143,209,.2)' }}>
        <div style={{
          height: '100%', transformOrigin: 'left',
          background: 'linear-gradient(90deg,#6E4C8C,#EDE7FA)',
          boxShadow: '0 0 10px rgba(216,194,236,.7)',
          animation: 'sp-progress 6.4s linear both',
        }} />
      </div>

      {/* Skip */}
      <button onClick={finish}
        className="absolute right-4 text-[11px] uppercase tracking-[0.25em] px-3 py-1.5 rounded-full"
        style={{
          top: 'calc(env(safe-area-inset-top, 0px) + 16px)',
          color: 'rgba(237,231,250,.85)', border: '1px solid rgba(185,143,209,.5)', background: 'rgba(0,0,0,.25)',
        }}>
        Skip
      </button>

      {/* Bottom credit — React Bits ShinyText */}
      <div className="absolute left-0 right-0 text-center" style={{
        bottom: 'calc(env(safe-area-inset-bottom, 0px) + 20px)',
        opacity: showCredit ? 1 : 0, animation: showCredit ? 'sp-rise .9s ease both' : undefined,
      }}>
        <span style={{ color: 'rgba(216,194,236,.8)', fontSize: '11px', letterSpacing: '0.25em', fontStyle: 'italic' }}>created by </span>
        <a href="https://softtechnix.com/" target="_blank" rel="noopener noreferrer"
          style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.25em', textDecoration: 'none' }}>
          <ShinyText text="SoftTechnix" color="#D8C2EC" shineColor="#ffffff" speed={2.5} />
        </a>
      </div>
    </div>
  )
}
