import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact BholaJee Fabrics — visit us at Cochinwala Market, Kharadar, Karachi, call or WhatsApp  0302 8575398, or email us.',
  alternates: { canonical: '/contact' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
