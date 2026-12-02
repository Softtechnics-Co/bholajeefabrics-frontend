import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact BholaJee Fabrics — visit us at Cochinwala Market, Kharadar, Karachi, call or WhatsApp 0332 2230254, or email us.',
  alternates: { canonical: '/contact' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
