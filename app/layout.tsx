import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import ConditionalLayout from '@/components/ConditionalLayout'
import ScrollRestoration from '@/components/ScrollRestoration'
import './globals.css'
import CardTransitionOverlay from '@/components/CardTransitionOverlay'
import ScrollProgress from '@/components/motion/ScrollProgress'
import { SHOP_PHONE_TEL, SHOP_ADDRESS } from '@/lib/siteConfig'
import MetaPixel from '@/components/MetaPixel'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://bholajeefabrics-frontend.vercel.app').replace(/\/$/, '')

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'BholaJee Fabrics | Men\'s Shalwar Kameez & Fine Suiting in Karachi',
    template: '%s | BholaJee Fabrics',
  },
  description: 'BholaJee Fabrics — premium men\'s shalwar kameez, unstitched suiting fabrics and wedding collection from Kharadar, Karachi. Order online, Cash on Delivery available.',
  keywords: ['BholaJee Fabrics', 'men shalwar kameez', 'suiting fabric', 'unstitched fabric', 'Karachi fabric shop', 'wedding collection', 'cash on delivery Pakistan'],
  applicationName: 'BholaJee Fabrics',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'BholaJee Fabrics',
    title: 'BholaJee Fabrics | Men\'s Shalwar Kameez & Fine Suiting',
    description: 'Premium men\'s shalwar kameez and fine suiting fabrics from Karachi. Cash on Delivery available.',
    url: '/',
    images: [{ url: '/logo.png', width: 500, height: 500, alt: 'BholaJee Fabrics' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BholaJee Fabrics | Men\'s Shalwar Kameez & Fine Suiting',
    description: 'Premium men\'s shalwar kameez and fine suiting fabrics from Karachi.',
    images: ['/logo.png'],
  },
  generator: 'create by Soft-Technix',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ClothingStore',
  name: 'BholaJee Fabrics',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/logo.png`,
  email: 'bholajeefabrics1@gmail.com',
  telephone: SHOP_PHONE_TEL,
  address: { '@type': 'PostalAddress', streetAddress: SHOP_ADDRESS, addressLocality: 'Karachi', addressRegion: 'Sindh', addressCountry: 'PK' },
  paymentAccepted: 'Cash on Delivery',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="bg-dawraz-white">
      <body className="font-sans antialiased bg-dawraz-white text-dawraz-charcoal flex flex-col min-h-screen">
        <MetaPixel />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Suspense fallback={null}>
          <ScrollRestoration />
        </Suspense>
        <ConditionalLayout>{children}</ConditionalLayout>
        <ScrollProgress />
        <CardTransitionOverlay />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}