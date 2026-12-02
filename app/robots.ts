import type { MetadataRoute } from 'next'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://bholajeefabrics-frontend.vercel.app').replace(/\/$/, '')

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/cart', '/checkout', '/profile', '/my-orders', '/order-success', '/login', '/signup'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
