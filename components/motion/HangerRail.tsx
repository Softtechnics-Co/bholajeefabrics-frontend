'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import type { Product } from '@/lib/types'

// Products hang from a rail: each one drops in, swings on hover.
export default function HangerRail({ products }: { products: Product[] }) {
  if (!products.length) return null
  return (
    <div className="relative w-full">
      {/* rail */}
      <motion.div
        className="mx-auto h-[3px] w-full origin-center rounded-full bg-gradient-to-r from-transparent via-[#6E4C8C] to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-0">
        {products.slice(0, 4).map((p, i) => {
          const img = p.images?.[0] || p.image
          return (
            <motion.div
              key={p.id}
              className="flex flex-col items-center"
              initial={{ y: -160, opacity: 0, rotate: -6 }}
              whileInView={{ y: 0, opacity: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', stiffness: 80, damping: 12, delay: i * 0.15 }}
            >
              {/* hanger hook */}
              <svg width="36" height="22" viewBox="0 0 36 22" className="text-[#6E4C8C]" aria-hidden="true">
                <path d="M18 2 a3 3 0 1 1 0.01 0 M18 6 L18 10 M18 10 L2 20 L34 20 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>

              <motion.div
                className="w-full origin-top"
                whileHover={{ rotate: [0, 4, -4, 2, 0], transition: { duration: 0.9 } }}
              >
                <Link href={`/products/${p.id}`} className="block group">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-white shadow-lg">
                    {img && (
                      <img
                        src={img}
                        alt={p.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <p className="mt-3 text-center text-sm font-bold text-[#3F2A56] line-clamp-1">{p.name}</p>
                  <p className="text-center text-xs text-[#6E4C8C]/70">Rs. {p.price}</p>
                </Link>
              </motion.div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
