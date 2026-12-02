import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sale',
  description: 'Shop discounted men\'s shalwar kameez and suiting fabrics on sale at BholaJee Fabrics.',
  alternates: { canonical: '/sale' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
