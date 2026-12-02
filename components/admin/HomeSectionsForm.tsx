'use client'

import { useEffect, useState } from 'react'
import { Loader2, Save, CheckCircle, LayoutGrid } from 'lucide-react'
import { DEFAULT_HOME_SECTIONS, adminUpdateHomeSections, type HomeSections } from '@/lib/homeSections'

const BASE = (process.env.NEXT_PUBLIC_API_URL || 'https://bholajeefabrics-backend.vercel.app').replace(/\/$/, '')

export default function HomeSectionsForm({ only }: { only?: 'newArrivals' | 'shopLook' } = {}) {
  const [data, setData] = useState<HomeSections>(DEFAULT_HOME_SECTIONS)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`${BASE}/api/home-sections`, { cache: 'no-store' })
      .then(r => r.json())
      .then(d => {
        const s = d?.homeSections
        if (s) setData({
          newArrivals: { ...DEFAULT_HOME_SECTIONS.newArrivals, ...s.newArrivals },
          shopLook:    { ...DEFAULT_HOME_SECTIONS.shopLook,    ...s.shopLook },
        })
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  async function save() {
    try {
      setSaving(true); setError(''); setSaved(false)
      await adminUpdateHomeSections(data)
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch (e: any) {
      setError(e.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const inputCls = 'w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-dawraz-black/20'

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
      <div className="flex items-center gap-2 mb-5">
        <LayoutGrid size={20} className="text-dawraz-black" />
        <h2 className="text-xl font-bold text-dawraz-black">Home Page Sections</h2>
      </div>

      {loading ? (
        <p className="text-sm text-gray-400">Loading...</p>
      ) : (
        <div className="space-y-6">
          {/* New Arrivals */}
          {(!only || only === 'newArrivals') && (
            <>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-dawraz-black">New Arrivals</p>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={data.newArrivals.isActive}
                  onChange={e => setData({ ...data, newArrivals: { ...data.newArrivals, isActive: e.target.checked } })}
                />
                Visible on site
              </label>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Heading</label>
              <input className={inputCls} value={data.newArrivals.title}
                onChange={e => setData({ ...data, newArrivals: { ...data.newArrivals, title: e.target.value } })} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Small label (upar wala text)</label>
              <input className={inputCls} value={data.newArrivals.subtitle}
                onChange={e => setData({ ...data, newArrivals: { ...data.newArrivals, subtitle: e.target.value } })} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Kitne products dikhane hain (1-24)</label>
              <input type="number" min={1} max={24} className={inputCls} value={data.newArrivals.count}
                onChange={e => setData({ ...data, newArrivals: { ...data.newArrivals, count: Number(e.target.value) || 8 } })} />
            </div>
          </div>

          </>
          )}

          {/* Shop The Look */}
          {(!only || only === 'shopLook') && (
          <div className="space-y-3 border-t pt-5">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-dawraz-black">Shop The Look</p>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={data.shopLook.isActive}
                  onChange={e => setData({ ...data, shopLook: { ...data.shopLook, isActive: e.target.checked } })}
                />
                Visible on site
              </label>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Heading</label>
              <input className={inputCls} value={data.shopLook.title}
                onChange={e => setData({ ...data, shopLook: { ...data.shopLook, title: e.target.value } })} />
            </div>
          </div>

          )}

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            onClick={save}
            disabled={saving}
            className="w-full bg-dawraz-black text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {saving ? <><Loader2 size={18} className="animate-spin" /> Saving...</>
              : saved ? <><CheckCircle size={18} /> Saved!</>
              : <><Save size={18} /> Save Sections</>}
          </button>
        </div>
      )}
    </div>
  )
}
