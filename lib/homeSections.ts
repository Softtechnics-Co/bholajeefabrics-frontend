const BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'https://bholajeefabrics-backend.vercel.app').replace(/\/$/, '')

export type HomeSections = {
  newArrivals: { isActive: boolean; title: string; subtitle: string; count: number }
  shopLook:    { isActive: boolean; title: string }
}

export const DEFAULT_HOME_SECTIONS: HomeSections = {
  newArrivals: { isActive: true, title: 'New Arrivals', subtitle: 'Bhola Jee Fabrics', count: 8 },
  shopLook:    { isActive: true, title: 'Shop The Look' },
}

// Server-side: admin ke settings se New Arrivals / Shop The Look ka status aur text.
export async function getHomeSections(): Promise<HomeSections> {
  try {
    const res = await fetch(`${BASE_URL}/api/home-sections`, { cache: 'no-store' })
    const data = await res.json()
    const s = data?.data?.homeSections ?? data?.homeSections
    if (!s) return DEFAULT_HOME_SECTIONS
    return {
      newArrivals: { ...DEFAULT_HOME_SECTIONS.newArrivals, ...s.newArrivals },
      shopLook:    { ...DEFAULT_HOME_SECTIONS.shopLook,    ...s.shopLook },
    }
  } catch {
    return DEFAULT_HOME_SECTIONS
  }
}

export async function adminUpdateHomeSections(body: Partial<HomeSections>) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') || '' : ''
  const res = await fetch(`${BASE_URL}/api/home-sections`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Save failed')
  return data
}
