import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Categories',
  description: 'Browse BholaJee Fabrics categories — premium suiting fabrics, shalwar kameez, wedding and casual wear.',
  alternates: { canonical: '/categories' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
