'use client'

import { useEffect, useMemo, useState } from 'react'
import { Loader2, RefreshCw } from 'lucide-react'
import { adminGetOrders } from '@/lib/api'

// Bank transfer orders ke payment screenshots, customer ki details ke saath.
export default function PaymentProofsPage() {
  const [orders, setOrders]   = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  async function load() {
    setLoading(true); setError('')
    try {
      const all: any[] = []
      let page = 1, pages = 1
      do {
        const res = await adminGetOrders({ page, limit: 50 })
        all.push(...(res.orders || []))
        pages = res.pages || 1
        page++
      } while (page <= pages && page <= 20)
      setOrders(all)
    } catch (e: any) {
      setError(e.message || 'Load nahi ho saka')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const proofs = useMemo(
    () => orders.filter(o => o.paymentMethod === 'bank_transfer' && o.paymentProofUrl),
    [orders],
  )

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dawraz-black">Payment Screenshots</h1>
          <p className="text-sm text-gray-400 mt-1">
            Bank transfer se payment karne wale customers ke screenshots, unki details ke saath.
          </p>
        </div>
        <button onClick={load} disabled={loading}
          className="inline-flex items-center gap-2 border border-gray-200 hover:bg-gray-50 text-sm px-3 py-2 rounded-lg">
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      {loading && <p className="text-sm text-gray-400 flex items-center gap-2"><Loader2 size={15} className="animate-spin" /> Loading...</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {!loading && !error && proofs.length === 0 && (
        <p className="text-sm text-gray-400">Abhi koi payment screenshot nahi hai.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {proofs.map(o => {
          const name  = o.shippingAddress?.fullName || o.user?.name || '—'
          const email = o.user?.email || o.email || '—'
          const phone = o.shippingAddress?.phone || '—'
          return (
            <div key={o._id} className="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col">
              <a href={o.paymentProofUrl} target="_blank" rel="noreferrer" className="block bg-gray-100">
                <img src={o.paymentProofUrl} alt="Payment screenshot" className="w-full max-h-80 object-contain" />
              </a>
              <div className="p-4 space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-gray-900">{name}</p>
                  <p className="font-semibold text-[#3F2A56]">Rs.{Number(o.totalAmount || 0).toLocaleString()}</p>
                </div>
                <p><span className="text-gray-400">Email: </span><span className="text-gray-800 break-all">{email}</span></p>
                <p><span className="text-gray-400">Phone: </span><a href={`tel:${phone}`} className="text-gray-800">{phone}</a></p>
                <div className="flex items-center justify-between text-xs text-gray-400 pt-1 border-t border-gray-100">
                  <span>Order: {o.trackingNumber || o.orderNumber || o._id.slice(-6)}</span>
                  <span>{o.status}</span>
                </div>
                <p className="text-xs text-gray-400">{new Date(o.createdAt).toLocaleString('en-PK')}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
