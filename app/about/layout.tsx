import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'About BholaJee Fabrics — specialists in men\'s shalwar kameez and fine suiting from Kharadar, Karachi.',
  alternates: { canonical: '/about' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
