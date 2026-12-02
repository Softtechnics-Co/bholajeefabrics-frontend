import type { MetadataRoute } from 'next'
import { getProducts, getCategories } from '@/lib/api'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://bholajeefabrics-frontend.vercel.app').replace(/\/$/, '')

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const pages = ['', '/categories', '/sale', '/about', '/contact', '/faq', '/shipping-info', '/exchange-policy', '/privacy-policy', '/terms-conditions']
  const entries: MetadataRoute.Sitemap = pages.map((p) => ({
    url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: p === '' ? 'daily' : 'weekly', priority: p === '' ? 1 : 0.6,
  }))

  try {
    const products = await getProducts()
    products.forEach((pr: any) => entries.push({
      url: `${SITE_URL}/products/${pr.slug || pr.id}`, lastModified: now, changeFrequency: 'weekly', priority: 0.8,
    }))
  } catch {}
  try {
    const cats = await getCategories()
    cats.forEach((c: any) => c.slug && entries.push({
      url: `${SITE_URL}/categories/${c.slug}`, lastModified: now, changeFrequency: 'weekly', priority: 0.7,
    }))
  } catch {}
  return entries
}
