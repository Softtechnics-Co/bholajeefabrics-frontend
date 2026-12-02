const BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'https://bholajeefabrics-backend.vercel.app').replace(/\/$/, '')

export type PaymentSettings = {
  codEnabled:    boolean
  bankEnabled:   boolean
  bankName:      string
  accountTitle:  string
  accountNumber: string
  iban:          string
  instructions:  string
  freeDelivery:  boolean
}

export const DEFAULT_PAYMENT_SETTINGS: PaymentSettings = {
  codEnabled: true, bankEnabled: false, bankName: '', accountTitle: '',
  accountNumber: '', iban: '', instructions: '', freeDelivery: true,
}

export async function getPaymentSettings(): Promise<PaymentSettings> {
  try {
    const res = await fetch(`${BASE_URL}/api/payment-settings`, { cache: 'no-store' })
    const data = await res.json()
    const s = data?.data?.paymentSettings ?? data?.paymentSettings
    if (!s) return DEFAULT_PAYMENT_SETTINGS
    return { ...DEFAULT_PAYMENT_SETTINGS, ...s }
  } catch {
    return DEFAULT_PAYMENT_SETTINGS
  }
}

export async function adminUpdatePaymentSettings(body: Partial<PaymentSettings>) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') || '' : ''
  const res = await fetch(`${BASE_URL}/api/payment-settings`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Save failed')
  return data
}
