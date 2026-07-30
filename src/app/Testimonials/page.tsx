import Link from 'next/link'
import { Star, ArrowRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Dr. Bhargava',
    role: 'Director, Bhargava Medical & Trauma Centre',
    quote: 'Karma Automation built bmtckanpur.in for our multi-specialty hospital. Patients can now book online consultations and access emergency service details effortlessly. It has truly improved how we reach and care for our community.',
    rating: 5,
    website: 'bmtckanpur.in',
  },
  {
    name: 'Dr. Priyanka Bhargava',
    role: 'Director, MedFemme',
    quote: 'With medfemme.in, Karma Automation gave us a patient-first platform for appointment scheduling and health education. The site is intuitive, mobile-friendly, and has noticeably reduced our front-desk workload.',
    rating: 5,
    website: 'medfemme.in',
  },
  {
    name: 'Nidhi Bhukania',
    role: 'Health Coach',
    quote: 'Karma Automation created coachnidhi.in — a warm and welcoming space where I can share wellness resources and book sessions with clients. It perfectly reflects my approach to holistic health coaching.',
    rating: 5,
    website: 'coachnidhi.in',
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
                  {t.website && (
                    <a
                      href={`https://${t.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#bfff00] text-[0.78rem] hover:underline inline-block mt-1"
                    >
                      {t.website}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
