import type { Metadata } from 'next'
import { getProductById } from '@/lib/api'
import ProductDetailClient from '@/components/ProductDetailClient'

const SITE_URL  = (process.env.NEXT_PUBLIC_SITE_URL || 'https://bholajeefabrics-frontend.vercel.app').replace(/\/$/, '')
const SITE_NAME = "BholaJee Fabrics"

function stripHtmlForMeta(html: string): string {
  if (!html) return ''
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&#\d+;/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

type PageProps = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const product = await getProductById(id)

  if (!product) {
    return {
      title: 'Product Not Found',
      description: `This product could not be found on ${SITE_NAME}.`,
    }
  }

  const image = product.image || product.images?.[0] || `${SITE_URL}/logo.png`
  const rawDesc = stripHtmlForMeta(product.description)
  const description = rawDesc
    ? `${rawDesc.slice(0, 140)}${rawDesc.length > 140 ? '…' : ''} — Rs.${product.price.toLocaleString()}. Shop now at ${SITE_NAME}.`
    : `Buy ${product.name} for Rs.${product.price.toLocaleString()} at ${SITE_NAME}. Cash on Delivery available.`
  // Template layout mein " | BholaJee Fabrics" pehle se add hota hai, is liye yahan sirf naam
  const title = `Buy ${product.name} Online`
  const url   = `${SITE_URL}/products/${product.slug || product.id}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      images: [
        {
          url: image,
          width: 1200,
          height: 1200,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [image],
    },
  }
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params
  const product = await getProductById(id)

  // Google ko current price batane ke liye Product structured data
  let jsonLd: Record<string, unknown> | null = null
  if (product) {
    const url = `${SITE_URL}/products/${product.slug || product.id}`
    const prices = (product.sizes || [])
      .map((s: any) => Number(s?.price))
      .filter((p: number) => Number.isFinite(p) && p > 0)
    const lowPrice  = prices.length ? Math.min(...prices) : product.price
    const highPrice = prices.length ? Math.max(...prices) : product.price
    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: stripHtmlForMeta(product.description).slice(0, 500),
      image: product.images?.length ? product.images : [product.image],
      sku: product.sku || product.id,
      category: product.category,
      brand: { '@type': 'Brand', name: SITE_NAME },
      offers: {
        '@type': 'AggregateOffer',
        url,
        priceCurrency: 'PKR',
        lowPrice,
        highPrice,
        offerCount: prices.length || 1,
        availability: product.inStock
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
        seller: { '@type': 'Organization', name: SITE_NAME },
      },
    }
  }

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ProductDetailClient product={product} />
    </>
  )
}