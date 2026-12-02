import { getCategories, getProducts, getTestimonials, getPopularProducts, getNewArrivals } from '@/lib/api'
import HeroSlider from '@/components/HeroSlider'
import CategoryCard from '@/components/CategoryCard'
import TestimonialSlider from '@/components/TestimonialSlider'
import FeaturedProductsGrid from '@/components/FeaturedProductsGrid'
import PopularProductsRow from '@/components/PopularProductsRow'
import Link from 'next/link'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import { RevealGroup, RevealItem } from '@/components/motion/MotionReveal'
import WhyUsGrid from '@/components/motion/WhyUsGrid'
import FrontBackFlip from '@/components/motion/FrontBackFlip'
import HangerRail from '@/components/motion/HangerRail'
import DarkCollection from '@/components/motion/DarkCollection'
import SplitHeading from '@/components/motion/SplitHeading'
import { getHomeSections } from '@/lib/homeSections'

export const revalidate = 0
import { Category } from '@/lib/types'
import RecentlyViewed from '@/components/RecentlyViewed'

function CategoryBentoGrid({ categories }: { categories: Category[] }) {
  if (categories.length === 0) return null
  const c = categories
  return (
    <div className="flex flex-col gap-3 w-full">
      {c[0] && <CategoryCard cat={c[0]} height="280px" animDelay={0} />}
      {(c[1] || c[2]) && (
        <div className="grid grid-cols-2 gap-3">
          {c[1] && <CategoryCard cat={c[1]} height="200px" animDelay={80} />}
          {c[2] && <CategoryCard cat={c[2]} height="200px" animDelay={140} />}
        </div>
      )}
      {c[3] && <CategoryCard cat={c[3]} height="280px" animDelay={200} />}
      {(c[4] || c[5]) && (
        <div className="grid grid-cols-2 gap-3">
          {c[4] && <CategoryCard cat={c[4]} height="200px" animDelay={280} />}
          {c[5] && <CategoryCard cat={c[5]} height="200px" animDelay={340} />}
        </div>
      )}
      {c[6] && <CategoryCard cat={c[6]} height="280px" animDelay={400} />}
      {(c[7] || c[8]) && (
        <div className="grid grid-cols-2 gap-3">
          {c[7] && <CategoryCard cat={c[7]} height="200px" animDelay={480} />}
          {c[8] && <CategoryCard cat={c[8]} height="200px" animDelay={540} />}
        </div>
      )}
      {c.length > 9 && (
        <div className="grid grid-cols-2 gap-3">
          {c.slice(9).map((cat, i) => (
            <CategoryCard key={cat.id} cat={cat} height="190px" animDelay={600 + i * 60} />
          ))}
        </div>
      )}
    </div>
  )
}

function DesktopGrid({ categories }: { categories: Category[] }) {
  if (categories.length === 0) return null
  const c = categories
  return (
    <div
      className="w-full min-w-0"
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gridTemplateRows: '340px 220px',
        gap: '16px',
      }}
    >
      <div style={{ gridColumn: '1 / 3', gridRow: '1 / 2' }} className="min-w-0 min-h-0">
        {c[0] && <CategoryCard cat={c[0]} height="100%" animDelay={0} />}
      </div>
      <div style={{ gridColumn: '3 / 4', gridRow: '1 / 3' }} className="min-w-0 min-h-0">
        {c[1] && <CategoryCard cat={c[1]} height="100%" animDelay={100} />}
      </div>
      <div style={{ gridColumn: '1 / 2', gridRow: '2 / 3' }} className="min-w-0 min-h-0">
        {c[2] && <CategoryCard cat={c[2]} height="100%" animDelay={180} />}
      </div>
      <div style={{ gridColumn: '2 / 3', gridRow: '2 / 3' }} className="min-w-0 min-h-0">
        {c[3] && <CategoryCard cat={c[3]} height="100%" animDelay={260} />}
      </div>
      {c.slice(4).map((cat, i) => (
        <div key={cat.id} className="min-w-0 min-h-0" style={{ minHeight: '200px' }}>
          <CategoryCard cat={cat} height="200px" animDelay={340 + i * 70} />
        </div>
      ))}
    </div>
  )
}

export default async function HomePage() {
  const categories       = await getCategories().catch(() => [])
  const products          = await getProducts({ limit: 200 }).catch(() => [])
  const testimonials      = await getTestimonials(9).catch(() => [])
  const popularProducts   = await getPopularProducts().catch(() => [])
  const homeSections      = await getHomeSections()
  const newArrivalProducts = await getNewArrivals().catch(() => [])

  const parentCats = categories.filter(c => !c.parentCategory)

  // ── Featured Products section ab sab products dikhata he, page-by-page (9 per page) ──
  const featured = products

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');

        body {
          background-image: none;
          background-size: 420px;
          background-attachment: scroll;
          background-repeat: repeat;
          background-color: #ffffff;
        }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .category-card {
          opacity: 0;
          animation: fadeSlideUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .section-heading-animate {
          opacity: 0;
          animation: fadeSlideUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.05s forwards;
        }

        .category-card-inner {
          background: rgba(255,255,255,0.15) !important;
          backdrop-filter: blur(8px) saturate(120%) !important;
          -webkit-backdrop-filter: blur(8px) saturate(120%) !important;
          border: 1px solid rgba(255,255,255,0.35) !important;
          border-radius: 16px !important;
          box-shadow: 0 4px 20px rgba(0,0,0,0.12) !important;
          transition: transform 0.25s ease, background 0.25s ease, box-shadow 0.25s ease !important;
        }
        .category-card-inner:hover {
          background: rgba(255,255,255,0.25) !important;
          transform: translateY(-4px) !important;
          box-shadow: 0 12px 32px rgba(0,0,0,0.20) !important;
        }

        .glass-section {
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
        }

        .featured-section {
          position: relative;
        }
        .featured-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: none;
          background-size: 420px;
          background-repeat: repeat;
          opacity: 0.04;
          pointer-events: none;
        }

        .glass-why-card {
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.16);
          border-radius: 14px;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .glass-why-card:hover {
          background: rgba(255,255,255,0.16);
          transform: translateY(-2px);
        }

        .testimonial-card {
          background: #ffffff;
          border: 1px solid rgba(110,76,140,0.10);
          border-radius: 14px;
          box-shadow: 0 2px 14px rgba(110,76,140,0.06);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .testimonial-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 28px rgba(110,76,140,0.12);
        }
      `}</style>

      {/* HeroSlider */}
      <div className="relative z-10">
        <HeroSlider />
      </div>

      <PopularProductsRow products={popularProducts} />

      {/* ── Dark New Arrivals grid (filters, hover quick view, wishlist) ── */}
      {homeSections.newArrivals.isActive && (
        <DarkCollection
          products={newArrivalProducts.length > 0 ? newArrivalProducts : featured.slice(0, 40)}
          title={homeSections.newArrivals.title}
          subtitle={homeSections.newArrivals.subtitle}
          count={homeSections.newArrivals.count}
        />
      )}

      {/* ── Shop The Look: front/back flip + hanging rail ── */}
      {homeSections.shopLook.isActive && popularProducts.length > 0 && (
        <section className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
          <RevealGroup className="text-center mb-10">
            <RevealItem>
              <h2
                className="text-[#6E4C8C] text-2xl md:text-3xl font-black tracking-wide uppercase"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {homeSections.shopLook.title}
              </h2>
            </RevealItem>
          </RevealGroup>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-12 items-start">
            <RevealGroup>
              <RevealItem>
                <FrontBackFlip images={popularProducts[0].images?.length ? popularProducts[0].images : [popularProducts[0].image]} alt={popularProducts[0].name} />
              </RevealItem>
            </RevealGroup>
            <HangerRail products={popularProducts.slice(1)} />
          </div>
        </section>
      )}

      {/* ── Shop By Category ── */}
      {parentCats.length > 0 && (
        <section className="glass-section pt-4 pb-14 sm:pt-6 w-full relative z-10">
          <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
            <AnimatedContent distance={40} blur={6} duration={0.9} className="text-center mb-10"><div>
              <h2
                className="text-[#6E4C8C] text-2xl md:text-3xl font-black tracking-wide uppercase drop-shadow-lg"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Shop By Category
              </h2>
              <div className="mx-auto mt-3 w-12 h-[2px] bg-gradient-to-r from-transparent via-[#6E4C8C] to-transparent" />
            </div></AnimatedContent>
            <div className="md:hidden">
              <CategoryBentoGrid categories={parentCats} />
            </div>
            <div className="hidden md:block w-full">
              <DesktopGrid categories={parentCats} />
            </div>
            <div className="text-center mt-8">
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 text-[#6E4C8C] text-sm font-semibold tracking-wider uppercase hover:text-white transition-colors duration-200 group"
              >
                View All Categories
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── Featured Products — DARK SECTION ── */}
      {featured.length > 0 && (
        <section className="featured-section py-12 relative z-10">
          <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 relative z-10">

            {/* ── Heading ── */}
            <AnimatedContent distance={40} duration={0.8}><div className="flex items-center justify-between mb-8 px-2 sm:px-0">
              <div className="flex items-center gap-3">
                {/* Dark pill badge with white text */}
                <span
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full"
                  style={{
                    background: 'linear-gradient(135deg, #3F2A56 0%, #6E4C8C 100%)',
                    boxShadow: '0 4px 16px rgba(63,42,86,0.35), inset 0 1px 0 rgba(255,255,255,0.12)',
                    border: '1px solid rgba(255,255,255,0.14)',
                  }}
                >
                  {/* small gold accent dot */}
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9B6FC0]" />
                  <span
                    className="text-white font-black tracking-wide text-base md:text-lg"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Featured Products
                  </span>
                </span>
              </div>

              <Link
                href="/categories"
                className="text-sm font-semibold text-[#6E4C8C]/60 hover:text-[#6E4C8C] transition-colors flex items-center gap-1"
              >
                View All
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            </AnimatedContent>

            {/* thin divider */}
            <div className="w-full h-px mb-8"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(63,42,86,0.18), transparent)' }} />

            {/* ── Product Grid — 2 cols mobile, 3 cols md+ — tight gap, cards full width, with working pagination ── */}
            <FeaturedProductsGrid products={featured} />

            {/* view all button */}
            <AnimatedContent distance={30} scale={0.9} className="mt-10 text-center"><div>
              <Link
                href="/categories"
                className="inline-block font-bold py-3 px-10 rounded-xl transition-all duration-200 hover:-translate-y-1 text-white"
                style={{
                  background: 'linear-gradient(135deg, #3F2A56 0%, #6E4C8C 100%)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  boxShadow: '0 4px 20px rgba(63,42,86,0.30)',
                }}
              >
                View Full Collection
              </Link>
            </div></AnimatedContent>

            <RecentlyViewed />
          </div>
        </section>
      )}

      {/* ── Why Us ── */}
      <section className="glass-section py-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContent distance={30}><h2 className="text-xl font-bold text-[#3F2A56] mb-6">Our services</h2></AnimatedContent>
          <WhyUsGrid />
        </div>
      </section>

      {/* ── Our Testimonials — slider, "Our services" ke neeche ── */}
      {testimonials.length > 0 && (
        <section className="glass-section py-12 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedContent distance={40} blur={6} className="text-center mb-9"><div>
              <h2
                className="text-[#6E4C8C] text-2xl md:text-3xl font-black tracking-wide uppercase"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Our Testimonials
              </h2>
              <div className="mx-auto mt-3 w-12 h-[2px] bg-gradient-to-r from-transparent via-[#6E4C8C] to-transparent" />
            </div></AnimatedContent>

            <AnimatedContent distance={60} duration={1}><TestimonialSlider testimonials={testimonials} /></AnimatedContent>
          </div>
        </section>
      )}
    </>
  )
}