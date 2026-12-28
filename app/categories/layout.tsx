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
  // Agar slug na mile to galat "undefined" title/canonical na banne den
  if (!slug || slug === 'undefined') {
    return { title: 'Categories', alternates: { canonical: '/categories' } }
  }
  const name = titleFromSlug(slug)
  const path = `/categories/${slug}`
  return {
    // Template layout mein " | BholaJee Fabrics" pehle se add hota hai
    title: `${name} | Buy Online`,
    description: `Shop ${name} fabric from BholaJee Fabrics, Karachi. Cash on Delivery available.`,
    alternates: { canonical: path },
    openGraph: { title: `${name} | BholaJee Fabrics`, url: path, type: 'website' },
  }
}

export default function CategoryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}