import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions for shopping at BholaJee Fabrics.',
  alternates: { canonical: '/terms-conditions' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
