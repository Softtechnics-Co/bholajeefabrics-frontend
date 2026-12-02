'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { Heart } from 'lucide-react'
import type { Product } from '@/lib/types'

// Dark "New Arrivals" grid: filter pills with a shared highlight, layout-animated
// cards, hover zoom + quick-view bar, heart toggle, sale badge.

const ALL = 'All'

export default function DarkCollection({
  products,
  title = 'New Arrivals',
  subtitle = 'Bhola Jee Fabrics',
  count = 8,
}: {
  products: Product[]
  title?: string
  subtitle?: string
  count?: number
}) {
  const [filter, setFilter] = useState<string>(ALL)
  const [liked, setLiked] = useState<Set<string>>(new Set())

  const categories = useMemo(() => {
    const names = Array.from(new Set(products.map(p => p.category).filter(Boolean)))
    return [ALL, ...names.slice(0, 5)]
  }, [products])

  const visible = useMemo(
    () => (filter === ALL ? products : products.filter(p => p.category === filter)),
    [products, filter],
  )

  function toggleLike(id: string) {
    setLiked(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  if (!products.length) return null

  return (
    <section className="relative z-10 w-full bg-transparent text-[#3F2A56] py-16 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
          <div>
            <p className="text-[#6E4C8C] text-xs tracking-[0.3em] uppercase mb-2">{subtitle}</p>
            <h2 className="text-3xl md:text-4xl font-black text-[#3F2A56]" style={{ fontFamily: "'Playfair Display', serif" }}>
              {title}
            </h2>
            <p className="text-[#6E4C8C]/70 text-sm mt-1">{visible.length} products</p>
          </div>

          {/* filter pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map(c => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className="relative px-4 py-1.5 rounded-full text-xs font-semibold border border-[#6E4C8C]/30 text-[#6E4C8C] hover:text-[#3F2A56]"
              >
                {filter === c && (
                  <motion.span
                    layoutId="dark-filter-pill"
                    className="absolute inset-0 rounded-full bg-[#9B6FC0]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </div>

        {/* grid */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          <AnimatePresence mode="popLayout">
            {visible.slice(0, count).map((p, i) => {
              const img = p.images?.[0] || p.image
              const onSale = !!p.originalPrice && p.originalPrice > p.price
              const isLiked = liked.has(p.id)
              return (
                <motion.article
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative"
                >
                  <Link href={`/products/${p.id}`} className="block">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-white/5">
                      {img && (
                        <img
                          src={img}
                          alt={p.name}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                      )}
                      {onSale && (
                        <span className="absolute top-3 left-3 rounded-md bg-[#E8590C] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                          Sale
                        </span>
                      )}
                      {/* quick view bar */}
                      <div className="absolute inset-x-0 bottom-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0 bg-black/70 py-2.5 text-center text-xs font-bold tracking-widest uppercase">
                        Quick View
                      </div>
                    </div>
                  </Link>

                  <button
                    type="button"
                    aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
                    onClick={() => toggleLike(p.id)}
                    className="absolute top-3 right-3 grid place-items-center h-8 w-8 rounded-full bg-black/50 backdrop-blur"
                  >
                    <motion.span
                      animate={{ scale: isLiked ? [1, 1.35, 1] : 1 }}
                      transition={{ duration: 0.35 }}
                      className="grid place-items-center"
                    >
                      <Heart size={16} className={isLiked ? 'fill-[#9B6FC0] text-[#9B6FC0]' : 'text-white'} />
                    </motion.span>
                  </button>

                  <div className="mt-3 flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-[#3F2A56] line-clamp-1">{p.name}</p>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-[#6E4C8C]">Rs. {p.price}</p>
                      {onSale && <p className="text-[11px] text-[#6E4C8C]/50 line-through">Rs. {p.originalPrice}</p>}
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 text-center">
          <Link
            href="/categories"
            className="inline-block rounded-xl border border-[#3F2A56]/30 px-8 py-3 text-sm font-bold tracking-widest uppercase text-[#3F2A56] hover:bg-[#3F2A56] hover:text-white transition-colors"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  )
}
