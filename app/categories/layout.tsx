import type { Metadata } from 'next'

type Props = {
  children: React.ReactNode
  params: Promise<{ slug: string }>
}

function titleFromSlug(slug: string) {
  return decodeURIComponent(slug)
    .split('-')
    .filter(Boolean)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

// Har category ka apna title aur canonical URL (parent /categories layout ko override karta hai)
export async function generateMetadata({ params }: { params: Props['params'] }): Promise<Metadata> {
  const { slug } = await params
  const name = titleFromSlug(slug)
  const path = `/categories/${slug}`
  return {
    title: `${name} | Buy Online`,
    description: `Shop ${name} fabric from BholaJee Fabrics, Karachi. Cash on Delivery available.`,
    alternates: { canonical: path },
    openGraph: { title: `${name} | BholaJee Fabrics`, url: path, type: 'website' },
  }
}

export default function CategoryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}