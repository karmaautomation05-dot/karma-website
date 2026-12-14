'use client'

import Link from 'next/link'
import Image from 'next/image'
import ShaderAura from './ShaderAura'
import { ArrowRight, Phone, Mail, Terminal } from 'lucide-react'

const socials = [
  { icon: 'ig', href: 'https://instagram.com/', label: 'Instagram' },
  { icon: 'tw', href: 'https://twitter.com/', label: 'Twitter' },
  { icon: 'li', href: 'https://linkedin.com/', label: 'LinkedIn' },
  { icon: 'fb', href: 'https://facebook.com/', label: 'Facebook' },
]

function SocialIcon({ type }: { type: string }) {
  if (type === 'ig') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  )
  if (type === 'tw') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4l11.733 16h4.267l-11.733 -16zM4 20l6.768 -6.768M19.5 4l-6.768 6.768"/>
    </svg>
  )
  if (type === 'li') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
    </svg>
  )
  if (type === 'fb') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
  return null
}

export default function Hero() {
  const currentYear = new Date().getFullYear()
  return (
    <section className="home-hero relative min-h-screen flex items-center overflow-hidden max-lg:overflow-visible max-lg:min-h-0 max-lg:block"
      style={{ background: '#050505' }}
    >
      <div className="absolute inset-0 max-lg:hidden translate-x-[20%]">
        <ShaderAura />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <Image
            src="/karmaAutomation-logo-light.png"
            alt="Karma Automation"
            width={200}
            height={50}
            className="opacity-70"
            priority
          />
        </div>
      </div>
      <div className="w-full max-w-[1300px] mx-auto px-5 relative z-10 pt-24 max-md:pt-[100px]">
        <div className="grid grid-cols-[1fr_0.8fr] gap-10 max-lg:grid-cols-1 max-lg:text-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(191,255,0,0.2)] bg-[rgba(191,255,0,0.05)] text-[#bfff00] text-[0.7rem] font-semibold tracking-[0.5px] mb-6 max-md:mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#bfff00] inline-block animate-pulse" />
              Available for New Projects • {currentYear}
            </div>

            <h1 className="text-[4.2rem] max-md:text-[2.5rem] max-sm:text-[2rem] font-extrabold leading-[1.05] tracking-[-1.5px] text-white mb-6 max-md:mb-4">
              We engineer the digital<br />
              infrastructure<br />
              <span className="wd-gradient-text">of tomorrow.</span>
            </h1>

            <p className="text-[#8a8d93] text-[1.1rem] max-md:text-[0.95rem] leading-relaxed max-w-[520px] max-lg:mx-auto mb-8">
              Karma Automation is a full-spectrum web development and digital marketing agency in Kanpur, India — building SEO-optimized websites, mobile apps, and growth campaigns for ambitious brands.
            </p>

            <div className="flex gap-4 max-lg:justify-center flex-wrap mb-10">
              <Link
                href="/Contact/"
                className="wd-neon-btn text-black px-8 py-4 rounded-[40px] text-[0.75rem] font-extrabold tracking-[1.5px] uppercase no-underline inline-flex items-center gap-2 transition-all duration-300"
              >
                Start Your Project <ArrowRight size={14} />
              </Link>
              <Link
                href="/Work/"
                className="border border-[rgba(255,255,255,0.15)] text-white px-8 py-4 rounded-[40px] text-[0.75rem] font-extrabold tracking-[1.5px] uppercase no-underline inline-flex items-center gap-2 transition-all duration-300 hover:border-[#bfff00] hover:text-[#bfff00]"
              >
                View Our Work
              </Link>
            </div>

            <div className="flex items-center gap-6 max-lg:justify-center flex-wrap">
              <div className="flex items-center gap-3 max-md:hidden">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full border border-[rgba(255,255,255,0.12)] flex items-center justify-center text-[#8a8d93] hover:text-[#bfff00] hover:border-[#bfff00] transition-all duration-300"
                    aria-label={s.label}
                  >
                    <SocialIcon type={s.icon} />
                  </a>
                ))}
              </div>
              <div className="h-6 w-px bg-[rgba(255,255,255,0.1)] max-md:hidden" />
              <div className="flex items-center gap-4 text-[#8a8d93] text-[0.75rem]">
                <a href="tel:+916392139577" className="hover:text-[#bfff00] transition-colors flex items-center gap-1.5 no-underline text-[#8a8d93]">
                  <Phone size={12} /> +91 63921 39577
                </a>
                <a href="mailto:karma.automation05@gmail.com" className="hover:text-[#bfff00] transition-colors flex items-center gap-1.5 no-underline text-[#8a8d93]">
                  <Mail size={12} /> karma.automation05@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-center justify-end pb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(191,255,0,0.08)] border border-[rgba(191,255,0,0.15)] text-[#bfff00] text-[0.65rem] font-mono mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#bfff00]" />
              status: true
            </div>
            <p className="text-[#8a8d93] text-[0.75rem] font-mono flex items-center justify-center gap-1.5">
              <Terminal size={10} />
              {'// system ready — deployment online'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
