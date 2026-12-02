import Link from 'next/link'
import { SHOP_PHONE_DISPLAY, SHOP_PHONE_TEL, SHOP_ADDRESS, SHOP_MAP_URL, SOCIAL_FACEBOOK, SOCIAL_INSTAGRAM, SOCIAL_TIKTOK } from '@/lib/siteConfig'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#3F2A56] text-white relative overflow-hidden">
      <div className="footer-glow" />

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand */}
          <AnimatedContent className="lg:col-span-1" distance={40} duration={0.8}><div>
            <Link href="/" className="inline-block mb-4 transition-transform duration-300 hover:scale-105">
              <img src="/logo-wide.png" alt="BholaJee Fabrics" 
                className="h-24 w-auto object-contain brightness-0 invert" />
            </Link>
            <p className="text-white text-sm leading-relaxed mb-4">
              Premium men's shalwar kameez and fine suiting fabrics.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: <Facebook size={16} />, href: SOCIAL_FACEBOOK },
                { icon: <Instagram size={16} />, href: SOCIAL_INSTAGRAM },
                { icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.16 8.16 0 004.77 1.52V6.76a4.85 4.85 0 01-1-.07z"/></svg>, href: SOCIAL_TIKTOK },
                
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 bg-[#6E4C8C]/60 hover:bg-[#B98FD1] rounded-full flex items-center justify-center
                             transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 hover:rotate-6 active:scale-95">
                  {s.icon}
                </a>
              ))}
            </div>
          </div></AnimatedContent>

          {/* Quick Links */}
          <AnimatedContent distance={40} duration={0.8} delay={0.1}><div>
            <h3 className="font-bold text-sm uppercase tracking-widest mb-4 text-white">Quick Links</h3>
            <AnimatedContent className="space-y-2" stagger={0.08} distance={24} direction="horizontal" duration={0.6} delay={0.2}>
              {[
                { name: 'Home',        href: '/' },
                { name: 'Categories',  href: '/categories' },
                { name: 'Track Order', href: '/track-order' },
                { name: 'About',       href: '/about' },
                { name: 'Contact',     href: '/contact' },
                { name: 'FAQ',         href: '/faq' },
              ].map((link, i) => (
                <div key={i}>
                  <Link href={link.href}
                    className="footer-link text-white hover:text-white text-sm transition-all duration-200 hover:translate-x-1 inline-block">
                    {link.name}
                  </Link>
                </div>
              ))}
            </AnimatedContent>
          </div></AnimatedContent>

          {/* Customer Service */}
          <AnimatedContent distance={40} duration={0.8} delay={0.2}><div>
            <h3 className=" font-bold text-sm uppercase tracking-widest mb-4 text-white">Customer Service</h3>
            <AnimatedContent className="space-y-2" stagger={0.08} distance={24} direction="horizontal" duration={0.6} delay={0.2}>
              {[
{ name: 'Shipping Info', href: '/shipping-info' },
{ name: 'Exchange Policy', href: '/exchange-policy' },
{ name: 'Privacy Policy', href: '/privacy-policy' },
{ name: 'Terms & Conditions', href: '/terms-conditions' },
              ].map((link, i) => (
                <div key={i}>
                  <Link href={link.href}
                    className="footer-link text-white hover:text-white text-sm transition-all duration-200 hover:translate-x-1 inline-block">
                    {link.name}
                  </Link>
                </div>
              ))}
            </AnimatedContent>
          </div></AnimatedContent>

          {/* Contact */}
          <AnimatedContent distance={40} duration={0.8} delay={0.3}><div>
            <h3 className="font-bold text-sm uppercase tracking-widest mb-4 text-white">Get in Touch</h3>
            <AnimatedContent className="space-y-3" stagger={0.08} distance={24} direction="horizontal" duration={0.6} delay={0.3}>
  {[
    { icon: <Mail size={14} />,   text: 'bholajeefabrics1@gmail.com',          href: 'mailto:bholajeefabrics1@gmail.com' },
    { icon: <Phone size={14} />,  text: SHOP_PHONE_DISPLAY,             href: `tel:${SHOP_PHONE_TEL}` },
    { icon: <MapPin size={14} />, text: SHOP_ADDRESS, href: SHOP_MAP_URL },
  ].map((item, i) => (
    <div key={i} className="flex items-start gap-2 text-white text-sm group">
      <span className="text-white mt-0.5 group-hover:scale-110 transition-transform duration-200 flex-shrink-0">
        {item.icon}
      </span>
      {item.href ? (
        <a href={item.href} {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="hover:text-white transition-colors duration-200">
          {item.text}
        </a>
      ) : (
        item.text
      )}
    </div>
  ))}
</AnimatedContent>
          </div></AnimatedContent>
        </div>
      </div>

      {/* Bottom bar */}
      <AnimatedContent distance={20} duration={0.8}><div className="border-t border-[#B98FD1]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white-500 text-xs">
            © {new Date().getFullYear()} BholaJee Fabrics. created by <a href="https://softtechnix.com" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">SoftTechnix</a>
          </p>
        </div>
      </div></AnimatedContent>
    </footer>
  )
}