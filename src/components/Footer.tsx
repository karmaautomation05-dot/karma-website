'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, Clock, MapPin } from 'lucide-react'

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

const socials = [
  { icon: 'ig', href: 'https://instagram.com/', label: 'Instagram' },
  { icon: 'tw', href: 'https://twitter.com/', label: 'Twitter' },
  { icon: 'li', href: 'https://linkedin.com/', label: 'LinkedIn' },
  { icon: 'fb', href: 'https://facebook.com/', label: 'Facebook' },
]

const keywordTabs = [
  {
    label: 'Web Dev',
    links: [
      { text: 'Web Development Kanpur', href: '/webdev/' },
      { text: 'Custom Websites', href: '/webdev/#capabilities' },
      { text: 'React & Next.js Development', href: '/webdev/#capabilities' },
      { text: 'Mobile App Development', href: '/mobileapp/' },
      { text: 'AI Automation Solutions', href: '/aiml/' },
      { text: 'System Integration', href: '/cloud/' },
    ]
  },
  {
    label: 'AI & Automation',
    links: [
      { text: 'AI Automation Services', href: '/aiml/' },
      { text: 'Chatbot Development', href: '/aiml/#capabilities' },
      { text: 'Workflow Automation', href: '/aiml/#capabilities' },
      { text: 'Predictive Analytics', href: '/aiml/#capabilities' },
      { text: 'Machine Learning India', href: '/aiml/' },
      { text: 'AI Integration', href: '/aiml/' },
    ]
  },
  {
    label: 'Integration',
    links: [
      { text: 'System Integration Services', href: '/cloud/' },
      { text: 'API Integration', href: '/cloud/#capabilities' },
      { text: 'Cloud & DevOps', href: '/cloud/' },
      { text: 'AWS & Azure', href: '/cloud/#capabilities' },
      { text: 'CI/CD Automation', href: '/cloud/#capabilities' },
      { text: 'Legacy System Migration', href: '/cloud/' },
    ]
  },
  {
    label: 'Contact',
    links: [
      { text: 'Contact Us', href: '/Contact/' },
      { text: 'Get a Quote', href: '/Contact/' },
      { text: 'Project Consultation', href: '/Contact/' },
      { text: 'Request Callback', href: '/Contact/' },
    ]
  }
]

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const [activeTab, setActiveTab] = useState(0)

  return (
    <footer className="site-footer-wrapper border-t border-[rgba(255,255,255,0.05)] pt-20 pb-0 max-md:pt-12" style={{ background: '#050505' }}>
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="footer-grid grid grid-cols-[1.2fr_0.75fr_0.85fr_0.9fr] max-md:grid-cols-1 gap-[28px_32px] mb-16 max-md:mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/karmaAutomation-logo-light.png"
                alt="Karma Automation"
                width={280}
                height={70}
                className="h-16 w-auto"
                style={{ objectFit: 'contain' }}
              />
            </div>
            <p className="text-[#8a8d93] text-[0.8rem] leading-relaxed mb-6">
              Full-spectrum web development, AI automation, and system integration company based in Kanpur, India.
            </p>
            <div className="flex gap-3 mb-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-[#8a8d93] hover:text-[#bfff00] hover:border-[#bfff00] transition-all duration-300 no-underline"
                  aria-label={s.label}
                >
                  <SocialIcon type={s.icon} />
                </a>
              ))}
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#8a8d93] text-[0.78rem]">
                <Clock size={13} className="text-[#bfff00] shrink-0" />
                <span>Mon–Sat: 10AM–8PM | Sun: 10AM–6PM</span>
              </div>
            </div>
          </div>

          <div>
            <h5 className="text-[#bfff00] text-[0.72rem] font-semibold uppercase tracking-[1.5px] mb-5">Quick Links</h5>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              {[{ text: 'About Us', href: '/About/' }, { text: 'Our Work', href: '/Work/' }, { text: 'Our Process', href: '/Process/' }, { text: 'Contact', href: '/Contact/' }].map((l, i) => (
                <li key={i}><Link href={l.href} className="text-[#8a8d93] text-[0.82rem] no-underline hover:text-white transition-colors duration-300">{l.text}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-[#bfff00] text-[0.72rem] font-semibold uppercase tracking-[1.5px] mb-5">Services</h5>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              {[{ text: 'Web & App Development', href: '/webdev/' }, { text: 'AI Automation', href: '/aiml/' }, { text: 'System Integration', href: '/cloud/' }, { text: 'All Services', href: '/Services/' }].map((l, i) => (
                <li key={i}><Link href={l.href} className="text-[#8a8d93] text-[0.82rem] no-underline hover:text-white transition-colors duration-300">{l.text}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-[#bfff00] text-[0.72rem] font-semibold uppercase tracking-[1.5px] mb-5">Contact</h5>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin size={13} className="text-[#bfff00] shrink-0 mt-0.5" />
                <p className="text-[#8a8d93] text-[0.78rem] leading-relaxed">
                  Plot No. 7, 637/638/639, G.T.Road, near Gandhi Gram Road, Bangali Colony, Ramadevi, Kanpur, Uttar Pradesh 208007
                </p>
              </div>
              <a href="tel:+916392139577" className="flex items-center gap-2 text-[#8a8d93] text-[0.78rem] no-underline hover:text-white transition-colors">
                <Phone size={13} className="text-[#bfff00] shrink-0" /> +91 63921 39577
              </a>
              <a href="mailto:karma.automation05@gmail.com" className="flex items-center gap-2 text-[#8a8d93] text-[0.78rem] no-underline hover:text-white transition-colors">
                <Mail size={13} className="text-[#bfff00] shrink-0" /> karma.automation05@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[rgba(255,255,255,0.05)] pt-10 pb-8 max-md:pt-6">
          <div className="flex gap-6 mb-8 flex-wrap">
            {keywordTabs.map((tab, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`text-[0.72rem] font-semibold uppercase tracking-[1px] bg-none border-none cursor-pointer transition-colors duration-300 ${activeTab === i ? 'text-[#bfff00]' : 'text-[#8a8d93] hover:text-white'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10 max-md:mb-6">
            {keywordTabs[activeTab].links.map((l, i) => (
              <Link key={i} href={l.href} className="text-[#8a8d93] text-[0.72rem] no-underline hover:text-[#bfff00] transition-colors duration-300">
                {l.text}
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-between max-md:flex-col max-md:gap-4 border-t border-[rgba(255,255,255,0.05)] pt-6">
            <p className="text-[#8a8d93] text-[0.72rem]">© {currentYear} Karma Automation. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/Services/" className="text-[#8a8d93] text-[0.72rem] no-underline hover:text-white transition-colors duration-300">Services</Link>
              <Link href="/Contact/" className="text-[#8a8d93] text-[0.72rem] no-underline hover:text-white transition-colors duration-300">Get a Quote</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
