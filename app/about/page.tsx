import Breadcrumb from '@/components/Breadcrumb'
import { Users, Target, Heart } from 'lucide-react'

export const metadata = {
  title: "About Us | BholaJee Fabrics",
  description: "BholaJee Fabrics — specialists in men's shalwar kameez and fine suiting fabrics",
}

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section
        className="py-12 relative"
        style={{
          backgroundImage: "none",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'About' }]} />
          <h1 className="text-4xl md:text-5xl font-bold text-dawraz-black mt-4 mb-4">
            About BholaJee Fabrics
          </h1>
        </div>
      </section>

      {/* Brand Story */}
      <section
        className="py-12 md:py-16 relative"
        style={{
          backgroundImage: "none",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-dawraz-black mb-4">Our Story</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                BholaJee Fabrics is a name built around men&apos;s wear. We specialise in shalwar
                kameez and fine suiting, bringing together premium fabrics, refined details and
                traditional tailoring for the modern gentleman.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                From premium suiting fabrics and designer collars to casual everyday wear and
                festive &amp; wedding collections, every piece is carefully selected so that you
                look sharp on every occasion — whether it is the office, Eid, or a family wedding.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We believe good clothing starts with good fabric. That is why quality, fit and
                finishing come first in everything we offer, and why our customers keep coming back.
              </p>
            </div>

            <div className="h-96 rounded-lg overflow-hidden shadow-lg">
              <img
                src="/about.jpeg"
                alt="About BholaJee Fabrics"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Values */}
      <section
        className="py-12 md:py-16 relative"
        style={{
          backgroundImage: "none",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-dawraz-black text-center mb-12">
            Our Mission & Values
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Our Mission',
                description:
                  'To dress every man in quality shalwar kameez and suiting that gives him confidence, comfort and a distinguished look for every occasion.',
              },
              {
                icon: Heart,
                title: 'Quality First',
                description:
                  'Premium fabrics, careful stitching and fine finishing — we never compromise on the quality of what we offer.',
              },
              {
                icon: Users,
                title: 'Customer Focus',
                description:
                  'Your satisfaction is our priority. Reach us on WhatsApp for fabric, size and order help — we are happy to guide you.',
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-gradient-to-br from-dawraz-gold to-dawraz-gold-dark rounded-lg flex items-center justify-center mb-4">
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-dawraz-charcoal mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        className="py-12 md:py-16 relative"
        style={{
          backgroundImage: "none",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-dawraz-black mb-12 text-center">
            Why Choose BholaJee Fabrics
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: 'Premium Suiting Fabrics', description: 'Carefully selected suiting fabrics with a rich feel, good drape and lasting wear.' },
              { title: 'Shalwar Kameez Specialists', description: "Men's shalwar kameez for everyday wear, festive days and weddings." },
              { title: 'Designer Collars & Details', description: 'Refined collars, cuts and finishing touches that set your outfit apart.' },
              { title: 'Traditional Tailoring', description: 'Time-honoured tailoring techniques for a clean, comfortable fit.' },
              { title: 'Easy Ordering', description: 'Order online with Cash on Delivery and track your parcel with your Order ID.' },
              { title: 'Friendly Support', description: 'Questions about fabric, size or exchange? Message us on WhatsApp anytime during business hours.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-dawraz-gold/20 flex items-center justify-center">
                    <span className="text-dawraz-gold font-bold">✓</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-dawraz-charcoal mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
