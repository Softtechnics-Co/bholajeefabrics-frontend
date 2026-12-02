'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

// Front / Back toggle: the image flips in 3D and the active side is highlighted.
// Auto-cycles between sides until the shopper picks one (then it stays put).
export default function FrontBackFlip({ images, alt }: { images: string[]; alt: string }) {
  const sides = images.filter(Boolean).slice(0, 2)
  const hasBack = sides.length > 1
  const labels = hasBack ? ['FRONT', 'BACK'] : ['FRONT']

  const [side, setSide] = useState<0 | 1>(0)
  const [manual, setManual] = useState(false)

  useEffect(() => {
    if (!hasBack || manual) return
    const id = setInterval(() => setSide(s => (s === 0 ? 1 : 0)), 2800)
    return () => clearInterval(id)
  }, [hasBack, manual])

  if (!sides.length) return null

  const current = hasBack ? side : 0

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative w-full aspect-[3/4] max-w-sm [perspective:1200px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={current}
            src={sides[current]}
            alt={`${alt} ${labels[current].toLowerCase()}`}
            className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-2xl"
            initial={{ rotateY: current === 0 ? -90 : 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: current === 0 ? 90 : -90, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
          />
        </AnimatePresence>
      </div>

      {hasBack && (
        <div className="relative flex gap-2 rounded-full bg-white p-1 shadow-md">
          {labels.map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => { setManual(true); setSide(i as 0 | 1) }}
              className="relative px-5 py-1.5 text-xs font-bold tracking-widest text-[#3F2A56]"
            >
              {current === i && (
                <motion.span
                  layoutId="flip-pill"
                  className="absolute inset-0 rounded-full bg-[#3F2A56]"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className={`relative ${current === i ? 'text-white' : ''}`}>{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
