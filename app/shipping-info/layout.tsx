import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shipping Info',
  description: 'Delivery charges, timelines and areas for BholaJee Fabrics orders.',
  alternates: { canonical: '/shipping-info' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
