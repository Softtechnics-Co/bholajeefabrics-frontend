'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Plus, Loader2, Check } from 'lucide-react'
import { getProducts, addToCart, getCart } from '@/lib/api'
import type { Product, Cart } from '@/lib/types'

// Checkout par "Aap ke liye aur" — cart mein na hone wale products, ek click se add.
// Jin products ko size/colour chunna ho, unke liye product page ka link.
export default function CheckoutSuggestions({
  cart,
  onCartChanged,
}: {
  cart: Cart | null
  onCartChanged: (c: Cart) => void
}) {
  const [products, setProducts] = useState<Product[]>([])
  const [busyId, setBusyId]     = useState<string | null>(null)
  const [doneId, setDoneId]     = useState<string | null>(null)
  const [err, setErr]           = useState('')

  useEffect(() => {
    getProducts({ limit: 12 })
      .then(list => setProducts(list))
      .catch(() => setProducts([]))
  }, [])

  const inCart = new Set((cart?.items || []).map((i: any) => i.product?._id))
  const suggestions = products
    .filter(p => p.inStock !== false && !inCart.has(p.id))
    .slice(0, 4)

  if (!suggestions.length) return null

  async function handleAdd(p: Product) {
    setBusyId(p.id); setErr('')
    try {
      await addToCart(p.id, 1)
      const fresh = await getCart()
      if (fresh) onCartChanged(fresh)
      setDoneId(p.id)
      setTimeout(() => setDoneId(d => (d === p.id ? null : d)), 2000)
    } catch (e: any) {
      setErr(e?.message || 'Cart mein add nahi ho saka')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="mt-10 pt-6 border-t border-gray-100">
      <p className="text-sm font-semibold text-gray-800 mb-1">Also take these with you</p>
      <p className="text-xs text-gray-400 mb-4">Ye bhi saath le jayein</p>

      <div className="grid grid-cols-2 gap-3">
        {suggestions.map(p => {
          const img = p.images?.[0] || p.image
          const needsChoice = (p.sizes?.length ?? 0) > 0 || (p.colours?.length ?? 0) > 0
          const isBusy = busyId === p.id
          const isDone = doneId === p.id
          return (
            <div key={p.id} className="border border-gray-200 rounded-lg bg-white overflow-hidden flex flex-col">
              <Link href={`/products/${p.id}`} className="block aspect-[3/4] bg-gray-100">
                {img && <img src={img} alt={p.name} className="w-full h-full object-cover" />}
              </Link>
              <div className="p-2.5 flex flex-col gap-1.5 flex-1">
                <p className="text-xs font-medium text-gray-800 line-clamp-2 min-h-[2rem]">{p.name}</p>
                <p className="text-sm font-bold text-[#3F2A56]">Rs.{p.price.toLocaleString()}</p>
                {needsChoice ? (
                  <Link href={`/products/${p.id}`}
                    className="mt-auto text-center text-xs font-semibold border border-[#3F2A56] text-[#3F2A56] hover:bg-[#3F2A56] hover:text-white py-1.5 rounded-md transition-colors">
                    Select size / colour
                  </Link>
                ) : (
                  <button type="button" onClick={() => handleAdd(p)} disabled={isBusy}
                    className="mt-auto flex items-center justify-center gap-1 bg-[#3F2A56] hover:bg-[#2A1A3D] disabled:opacity-60 text-white text-xs font-semibold py-1.5 rounded-md transition-colors">
                    {isBusy ? <Loader2 size={13} className="animate-spin" />
                      : isDone ? <><Check size={13} /> Added</>
                      : <><Plus size={13} /> Add</>}
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
      {err && <p className="text-xs text-red-600 mt-2">{err}</p>}
    </div>
  )
}
