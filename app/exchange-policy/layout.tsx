import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Exchange Policy',
  description: 'BholaJee Fabrics exchange policy — how to request an exchange for your order.',
  alternates: { canonical: '/exchange-policy' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
