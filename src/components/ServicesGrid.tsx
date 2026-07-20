'use client'

import Link from 'next/link'
import { Globe, Cpu, Network } from 'lucide-react'

const services = [
  {
    title: 'Website & App\nDevelopment',
    desc: 'Custom websites, web applications, and mobile apps built with modern technologies — React, Next.js, Node.js, and cloud-native stacks for businesses in Kanpur and beyond.',
    href: '/webdev/',
    icon: Globe,
  },
  {
    title: 'AI Automation',
    desc: 'Intelligent automation solutions including chatbots, workflow automation, predictive analytics, and ML integration to streamline your business operations.',
    href: '/aiml/',
    icon: Cpu,
  },
  {
    title: 'System\nIntegration',
    desc: 'Seamless integration of APIs, third-party services, legacy systems, and cloud platforms (AWS, Azure) to create a unified technology ecosystem.',
    href: '/cloud/',
    icon: Network,
  },
]

export default function ServicesGrid() {
  return (
    <section className="py-24 max-md:py-16" style={{ background: '#050505' }}>
      <div className="max-w-[1300px] mx-auto px-5">
        <div className="mb-4">
          <span className="text-[#bfff00] text-[0.72rem] font-semibold tracking-[1.5px] uppercase">What We Do</span>
        </div>
        <h2 className="text-white text-[2.2rem] max-md:text-[1.8rem] font-bold leading-[1.15] mb-6">
          End-to-end digital<br />
          solutions that scale.
        </h2>
        <p className="text-[#8a8d93] text-[0.95rem] max-w-[600px] mb-14 max-md:mb-10">
          From idea to impact — <Link href="/Services/" className="text-[#bfff00] no-underline">web development</Link>,{' '}
          <Link href="/aiml/" className="text-[#bfff00] no-underline">AI automation</Link>, and{' '}
          <Link href="/cloud/" className="text-[#bfff00] no-underline">system integration</Link> solutions for businesses across India.
        </p>

        <div className="home-services-grid grid grid-cols-3 max-md:grid-cols-1 gap-[15px]">
          {services.map((s, i) => (
            <Link
              key={i}
              href={s.href}
              className="wd-service-card block bg-[#0d0e11] border border-[rgba(255,255,255,0.05)] rounded-xl p-8 no-underline transition-all duration-300 hover:bg-[#13151a] hover:border-[rgba(191,255,0,0.25)] group"
            >
              <div className="w-12 h-12 rounded-lg bg-[rgba(191,255,0,0.08)] flex items-center justify-center mb-5 group-hover:bg-[rgba(191,255,0,0.15)] transition-colors">
                <s.icon size={24} className="text-[#bfff00]" />
              </div>
              <h4 className="text-white text-[1.1rem] font-semibold mb-3 whitespace-pre-line leading-tight">{s.title}</h4>
              <p className="text-[#8a8d93] text-[0.85rem] leading-relaxed">{s.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
