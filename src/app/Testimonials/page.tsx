import Link from 'next/link'
import { Star, ArrowRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Dr. Bhargava',
    role: 'Director, Bhargava Medical & Trauma Centre',
    quote: 'Karma Automation built our multi-specialty hospital website using Next.js. The team delivered a fast, SEO-optimized site with departmental info, emergency services, and online consultation booking. Our patients love the seamless experience.',
    rating: 5,
  },
  {
    name: 'MedFemme Team',
    role: 'Healthcare Provider',
    quote: 'Karma Automation built our healthcare website on Next.js with appointment booking, patient resources, and a clean informational layout. The site is fast, mobile-friendly, and perfectly represents our brand.',
    rating: 5,
  },
  {
    name: 'Rahul Gupta',
    role: 'Small Business Owner, Kanpur',
    quote: 'Our business website built by Karma Automation has been a game changer. The SEO optimization brought us consistent leads, and the design perfectly represents our brand.',
    rating: 5,
  },
]

export default function TestimonialsPage() {
  return (
    <>
      <section className="pt-36 pb-20 max-md:pt-28 max-md:pb-14" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="mb-4">
            <span className="text-[#bfff00] text-[0.72rem] font-semibold tracking-[1.5px] uppercase">Testimonials</span>
          </div>
          <h1 className="text-[3.5rem] max-md:text-[2.2rem] font-extrabold leading-[1.05] tracking-[-1.5px] text-white mb-6">
            What our clients say.
          </h1>
          <p className="text-[#8a8d93] text-[1.05rem] max-w-[560px] leading-relaxed">
            Real feedback from real clients. We take pride in delivering results that speak for themselves.
          </p>
        </div>
      </section>

      <section className="pb-24 max-md:pb-16" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="grid grid-cols-3 max-md:grid-cols-1 max-lg:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-[#0d0e11] border border-[rgba(255,255,255,0.05)] rounded-xl p-8 transition-all duration-300 hover:border-[rgba(191,255,0,0.2)]">
                <Quote size={28} className="text-[#bfff00] opacity-30 mb-4" />
                <p className="text-[#e0e0e0] text-[0.9rem] leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="text-[#bfff00] fill-[#bfff00]" />
                  ))}
                </div>
                <div>
                  <p className="text-white text-[0.9rem] font-semibold">{t.name}</p>
                  <p className="text-[#8a8d93] text-[0.78rem]">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
