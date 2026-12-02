import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers about BholaJee Fabrics products, ordering, delivery, Cash on Delivery payment and exchange policy.',
  alternates: { canonical: '/faq' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
