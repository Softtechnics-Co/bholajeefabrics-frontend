import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Track Order',
  description: 'BholaJee Fabrics',
  robots: { index: false, follow: false },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
