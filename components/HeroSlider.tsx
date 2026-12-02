'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

interface Slider {
  _id:        string
  image?:     { url: string }
  video?:     { url: string }
  heading1:   string
  heading2:   string
  heading3:   string
  buttonText: string
  buttonLink: string
}

// Cloudinary URL ko size ke hisaab se chhota/bada karta hai (desktop 1500, mobile 750).
// Non-Cloudinary URL jaisa hai waisa hi rehta hai.
function sizedUrl(url: string, width: number) {
  if (!url || !url.includes('/upload/')) return url
  return url.replace('/upload/', `/upload/w_${width},c_limit,f_auto,q_auto/`)
}

// clamp so extreme portrait/landscape uploads don't blow up the mobile box
const MIN_RATIO = 0.7   // capped portrait (taller than this gets treated as this)
const MAX_RATIO = 1.6   // capped landscape (wide banners show more of the image on mobile)

export default function HeroSlider() {
  const [sliders, setSliders] = useState<Slider[]>([])
  const [current, setCurrent] = useState(0)
  const [loading, setLoading] = useState(true)
  const [ratios, setRatios] = useState<Record<string, number>>({})
  const touchX = useRef<number | null>(null)

  function handleImgLoad(id: string, e: React.SyntheticEvent<HTMLImageElement>) {
    const img = e.currentTarget
    if (!img.naturalWidth || !img.naturalHeight) return
    const r = img.naturalWidth / img.naturalHeight
    setRatios(prev => (prev[id] ? prev : { ...prev, [id]: r }))
  }

  useEffect(() => {
    const base = (process.env.NEXT_PUBLIC_API_URL || 'https://bholajeefabrics-backend.vercel.app').replace(/\/$/, '')
    fetch(`${base}/api/slider`)
      .then(r => r.json())
      .then(d => { setSliders(d.sliders || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (sliders.length <= 1) return
    const t = setInterval(() => setCurrent(c => (c + 1) % sliders.length), 5000)
    return () => clearInterval(t)
  }, [sliders.length])

  function prev() { setCurrent(c => (c - 1 + sliders.length) % sliders.length) }
  function next() { setCurrent(c => (c + 1) % sliders.length) }

  function onTouchStart(e: React.TouchEvent) { touchX.current = e.touches[0].clientX }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 40) dx < 0 ? next() : prev()
    touchX.current = null
  }

  if (loading) return (
    <div className="w-full bg-gray-100 animate-pulse aspect-[3/4] min-h-[460px] max-h-[680px] sm:aspect-[16/9] sm:min-h-[400px] md:aspect-[16/8] md:min-h-[380px]" />
  )

  if (sliders.length === 0) return null

  const s = sliders[current]

  // real aspect ratio of the current slide's image, clamped so mobile box
  // stays sensible whether admin uploaded a 3:4 portrait or a 16:9 landscape shot
  const rawRatio = ratios[s._id]
  const knownRatio = rawRatio ? Math.min(Math.max(rawRatio, MIN_RATIO), MAX_RATIO) : null

  // desktop banner ab hamesha center-crop — ratio-based switching hata di,
  // isse image dependably "set" dikhti he chahe original photo ka shape kuch bhi ho

  const crystalButtonStyle: React.CSSProperties = {
    background:           'rgba(255,255,255,0.16)',
    backdropFilter:       'blur(14px) saturate(180%)',
    WebkitBackdropFilter: 'blur(14px) saturate(180%)',
    border:               '1px solid rgba(255,255,255,0.4)',
    boxShadow:            '0 4px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.45)',
    color:                '#fff',
  }

  return (
    <div
      className={`relative w-full overflow-hidden select-none
                 ${knownRatio ? 'aspect-[var(--hero-ratio)] min-h-[200px] max-h-[720px]' : 'aspect-[3/4] min-h-[460px] max-h-[680px]'}
                 sm:aspect-[16/9] sm:min-h-[400px]
                 md:aspect-auto md:h-[100vh] md:min-h-[600px] md:max-h-none`}
      style={knownRatio ? ({ '--hero-ratio': knownRatio } as React.CSSProperties) : undefined}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <style>{`
        @keyframes kenburnsZoom {
          0%   { transform: scale(1.18); }
          100% { transform: scale(1); }
        }
      `}</style>

      {/* Images */}
      {sliders.map((slide, i) => (
        <div
          key={slide._id}
          className="absolute inset-0 overflow-hidden transition-opacity duration-700"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          {/* Desktop: blurred backdrop so the full image fits without empty bars */}
          {slide.image?.url && (
            <img
              src={slide.image.url}
              alt=""
              aria-hidden="true"
              className="hidden md:block absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-50"
            />
          )}
          {slide.video?.url ? (
            <video
              key={i === current ? `vid-${current}` : 'vid-static'}
              src={slide.video.url}
              poster={slide.image?.url || undefined}
              autoPlay={i === current}
              muted
              loop
              playsInline
              preload="auto"
              className="relative w-full h-full object-cover object-top md:object-cover"
            />
          ) : slide.image?.url ? (
          <picture className="contents">
            <source media="(min-width: 768px)" srcSet={sizedUrl(slide.image.url, 1500)} />
            <img
              key={i === current ? `zoom-${current}` : 'static'}
              src={sizedUrl(slide.image.url, 750)}
              alt={slide.heading1 || 'Slide'}
              className={`relative w-full h-full object-cover object-top md:object-contain md:object-center md:[animation:none!important]`}
              onLoad={(e) => handleImgLoad(slide._id, e)}
              style={{
                transformOrigin: 'center center',
                animation: i === current ? 'kenburnsZoom 6s ease-out forwards' : 'none',
              }}
            />
          </picture>
          ) : null}
        </div>
      ))}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      {/* ── Mobile: bottom-left text + button ── */}
      <div className="absolute inset-0 flex flex-col justify-end px-5 pb-12 max-w-xl gap-2 md:hidden">
        {s.heading3 && (
          <p className="text-white/80 text-[10px] font-medium tracking-widest uppercase">
            {s.heading3}
          </p>
        )}
        {s.heading1 && (
          <h1 className="text-white text-xl sm:text-2xl font-black leading-snug drop-shadow-xl">
            {s.heading1}
          </h1>
        )}
        {s.heading2 && (
          <p className="text-white/85 text-sm font-semibold drop-shadow leading-snug">
            {s.heading2}
          </p>
        )}
        {s.buttonText && s.buttonLink && (
          <div className="mt-4">
            <Link href={s.buttonLink}
              className="inline-flex items-center gap-1.5 px-4 py-2
                         font-semibold rounded-full text-xs
                         transition-all hover:scale-105 active:scale-95"
              style={crystalButtonStyle}
            >
              {s.buttonText}
              <ChevronRight size={13} />
            </Link>
          </div>
        )}
      </div>

      {/* ── Desktop: heading top-left, button bottom-center ── */}
      <div className="hidden md:flex absolute inset-0 flex-col">

        {/* Heading — left side, vertically centered */}
        <div className="flex flex-col justify-center flex-1 px-16 max-w-xl gap-2">
          {s.heading3 && (
            <p className="text-white/80 text-xs font-medium tracking-widest uppercase">
              {s.heading3}
            </p>
          )}
          {s.heading1 && (
            <h1 className="text-white text-4xl lg:text-5xl font-black leading-tight drop-shadow-xl">
              {s.heading1}
            </h1>
          )}
          {s.heading2 && (
            <p className="text-white/85 text-xl font-semibold drop-shadow">
              {s.heading2}
            </p>
          )}
        </div>

        {/* Button — bottom-center */}
        {s.buttonText && s.buttonLink && (
          <div className="flex justify-center pb-10">
            <Link href={s.buttonLink}
              className="inline-flex items-center gap-2 px-8 py-3.5
                         font-bold rounded-full text-base tracking-wide
                         transition-all duration-200 hover:scale-105 active:scale-95
                         hover:shadow-2xl"
              style={{
                ...crystalButtonStyle,
                fontSize: '15px',
                letterSpacing: '0.04em',
              }}
            >
              {s.buttonText}
              <ChevronRight size={18} />
            </Link>
          </div>
        )}
      </div>

      {/* Dots */}
      {sliders.length > 1 && (
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
          {sliders.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/45 hover:bg-white/70'}`} />
          ))}
        </div>
      )}
    </div>
  )
}