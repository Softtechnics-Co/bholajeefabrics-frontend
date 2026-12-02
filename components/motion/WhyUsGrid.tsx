'use client'

import { motion } from 'motion/react'
import { RevealGroup, RevealItem } from './MotionReveal'

const ITEMS = [
  { icon: '🚚', title: 'Cash on Delivery', desc: 'Karachi only' },
  { icon: '📦', title: 'Fast Dispatch',    desc: 'Same day shipping' },
  { icon: '↩️', title: 'Easy Returns',     desc: '7 day return policy' },
  { icon: '⭐', title: 'Premium Quality',  desc: '100% original products' },
]

export default function WhyUsGrid() {
  return (
    <RevealGroup className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
      {ITEMS.map((item, i) => (
        <RevealItem key={item.title} className="h-full">
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            className="glass-why-card flex flex-col items-center gap-2 p-4 h-full"
          >
            <motion.span
              className="text-3xl"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
            >
              {item.icon}
            </motion.span>
            <p className="font-bold text-[#6E4C8C] text-sm">{item.title}</p>
            <p className="text-xs text-[#6E4C8C]/60">{item.desc}</p>
          </motion.div>
        </RevealItem>
      ))}
    </RevealGroup>
  )
}
