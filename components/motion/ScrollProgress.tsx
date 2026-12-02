'use client'

import { motion, useScroll, useSpring } from 'motion/react'

// Thin plum progress bar pinned to the top of the viewport.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[9999] bg-gradient-to-r from-[#3F2A56] via-[#6E4C8C] to-[#9B6FC0]"
      style={{ scaleX }}
    />
  )
}
