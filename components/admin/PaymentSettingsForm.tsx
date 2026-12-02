'use client'

import { useEffect, useState } from 'react'
import { Loader2, Check } from 'lucide-react'
import { getPaymentSettings, adminUpdatePaymentSettings, DEFAULT_PAYMENT_SETTINGS, type PaymentSettings } from '@/lib/paymentSettings'

function Toggle({ on, onChange, label, hint }: { on: boolean; onChange: (v: boolean) => void; label: string; hint?: string }) {
  return (
    <label className="flex items-start justify-between gap-4 py-3 cursor-pointer">
      <div>
        <p className="text-sm font-semibold text-gray-800">{label}</p>
        {hint && <p className="text-xs text-gray-400 mt-0.5">{hint}</p>}
      </div>
      <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)}
        className={`relative shrink-0 w-11 h-6 rounded-full transition-colors ${on ? 'bg-[#3F2A56]' : 'bg-gray-300'}`}>
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-5' : ''}`} />
      </button>
    </label>
  )
}

export default function PaymentSettingsForm() {
  const [s, setS]         = useState<PaymentSettings>(DEFAULT_PAYMENT_SETTINGS)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving]   = useState(false)
  const [saved, setSaved]     = useState(false)
  const [error, setError]     = useState('')

  useEffect(() => {
    getPaymentSettings().then(setS).finally(() => setLoading(false))
  }, [])

  function field(key: keyof PaymentSettings, label: string, placeholder = '') {
    return (
      <div>
        <label className="block text-xs font-semibold text-gray-500 mb-1">{label}</label>
        <input value={String(s[key] ?? '')} placeholder={placeholder}
          onChange={e => setS(p => ({ ...p, [key]: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#3F2A56]" />
      </div>
    )
  }

  async function handleSave() {
    setSaving(true); setError(''); setSaved(false)
    try {
      await adminUpdatePaymentSettings(s)
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch (e: any) {
      setError(e.message || 'Save nahi ho saka')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="text-sm text-gray-400">Loading...</p>

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 px-5 divide-y divide-gray-100">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider pt-4 pb-1">Payment methods</p>
        <Toggle label="Cash on Delivery" hint="Customer order aane par payment karega"
          on={s.codEnabled} onChange={v => setS(p => ({ ...p, codEnabled: v }))} />
        <Toggle label="Bank Transfer" hint="Customer bank mein payment karke screenshot upload karega"
          on={s.bankEnabled} onChange={v => setS(p => ({ ...p, bankEnabled: v }))} />
        <Toggle label="Free delivery" hint="On: sab orders par delivery charge 0. Off: area ke hisaab se charge"
          on={s.freeDelivery} onChange={v => setS(p => ({ ...p, freeDelivery: v }))} />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Bank account details</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {field('bankName', 'Bank name', 'jaise Meezan Bank')}
          {field('accountTitle', 'Account title', 'Account ka naam')}
          {field('accountNumber', 'Account number', '')}
          {field('iban', 'IBAN', 'PK00 XXXX 0000 0000 0000 0000')}
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1">Instructions (optional)</label>
          <textarea rows={3} value={s.instructions} placeholder="jaise: Payment ke baad screenshot upload karein"
            onChange={e => setS(p => ({ ...p, instructions: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#3F2A56]" />
        </div>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      <button type="button" onClick={handleSave} disabled={saving}
        className="inline-flex items-center gap-2 bg-[#3F2A56] hover:bg-[#2A1A3D] disabled:opacity-60 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors">
        {saving ? <><Loader2 size={15} className="animate-spin" /> Saving...</>
          : saved ? <><Check size={15} /> Saved</>
          : 'Save payment settings'}
      </button>
    </div>
  )
}
