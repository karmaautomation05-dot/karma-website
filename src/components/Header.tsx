'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const navItems = [
  {
    label: 'Home',
    href: '/'
  },
  {
    label: 'About',
    href: '/About/'
  },
  {
    label: 'Services',
    href: '/Services/',
    mega: {
      cols: 3,
      className: 'wd-mega-grid',
      content: (
        <>
          <div className="wd-mega-col">
            <h6>Website &amp; App Development</h6>
            <ul className="wd-mega-links">
              <li><a href="/webdev/" className="wd-mega-main">Custom Websites</a>
                <ul className="wd-mega-sublinks">
                  <li><a href="/webdev/#capabilities">React &amp; Next.js</a></li>
                  <li><a href="/webdev/#capabilities">Node.js Backend</a></li>
                </ul>
              </li>
              <li><a href="/mobileapp/" className="wd-mega-main">Mobile Apps</a>
                <ul className="wd-mega-sublinks">
                  <li><a href="/mobileapp/#capabilities">iOS &amp; Android</a></li>
                  <li><a href="/mobileapp/#capabilities">Cross-Platform</a></li>
                </ul>
              </li>
            </ul>
          </div>
          <div className="wd-mega-col">
            <h6>AI Automation</h6>
            <ul className="wd-mega-links">
              <li><a href="/aiml/" className="wd-mega-main">Chatbots &amp; Automation</a></li>
              <li><a href="/aiml/#capabilities">Workflow Automation</a></li>
            </ul>
          </div>
          <div className="wd-mega-col">
            <h6>System Integration</h6>
            <ul className="wd-mega-links">
              <li><a href="/cloud/" className="wd-mega-main">API Integration</a></li>
              <li><a href="/cloud/#capabilities">WhatsApp Integration</a></li>
              <li><a href="/cloud/#capabilities">Legacy System Migration</a></li>
            </ul>
          </div>
        </>
      )
    }
  },
  {
    label: 'Commitment',
    href: '/Commitment/'
  },
  {
    label: 'Testimonials',
    href: '/Testimonials/'
  },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeMega, setActiveMega] = useState<number | null>(null)
  const [mobileAccordion, setMobileAccordion] = useState<number | null>(null)
  const megaTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  function handleMegaEnter(i: number) {
    if (megaTimeout.current) clearTimeout(megaTimeout.current)
    setActiveMega(i)
  }

  function handleMegaLeave() {
    megaTimeout.current = setTimeout(() => setActiveMega(null), 150)
  }

  function handlePanelEnter() {
    if (megaTimeout.current) clearTimeout(megaTimeout.current)
  }

  return (
    <>
      <div className="floating-header-wrapper">
        <div className="wd-header-stack">
          <nav className="glass-navbar rounded-[60px] border border-[rgba(255,255,255,0.08)] bg-[rgba(13,14,17,0.75)] flex items-center justify-between px-[25px] py-[8px] pr-[12px] shadow-[0_20px_40px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)] w-full max-w-[1050px]">
            <Link href="/" className="nav-brand flex items-center gap-3 no-underline">
              <Image
                src="/karmaAutomation-logo-light.png"
                alt="Karma Automation"
                width={200}
                height={50}
                className="h-12 w-auto drop-shadow-[0_0_12px_rgba(191,255,0,0.15)]"
                style={{ objectFit: 'contain' }}
              />
            </Link>

            <div className="nav-links-container flex items-center gap-[35px]">
              {navItems.map((item, i) => (
                <div
                  key={i}
                  className="nav-mega-trigger relative"
                  onMouseEnter={() => item.mega && handleMegaEnter(i)}
                  onMouseLeave={() => item.mega && handleMegaLeave()}
                >
                  <Link
                    href={item.href}
                    className="nav-link text-[#e0e0e0] no-underline text-[0.85rem] font-medium transition-colors duration-300 hover:text-white inline-flex items-center gap-[5px]"
                  >
                    {item.label}
                    {item.mega && (
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" className={`transition-transform duration-250 ${activeMega === i ? 'rotate-180' : ''}`}>
                        <path d="M2.5 4L5.5 7L8.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </Link>
                </div>
              ))}
            </div>

            <Link
              href="/Contact/"
              className="nav-action-btn bg-[#bfff00] text-black no-underline px-[28px] py-[14px] rounded-[40px] text-[0.75rem] font-extrabold tracking-[1.5px] uppercase inline-flex items-center gap-2 transition-all duration-300 hover:-translate-y-[1px]"
            >
              Book a Free Demo
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>

            <button
              className="mobile-menu-toggle hidden bg-transparent border-none text-white cursor-pointer p-[10px]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round"/>
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round"/>
                )}
              </svg>
            </button>
          </nav>

          <div
            className={`wd-mega-panels w-full pt-[10px] relative transition-all duration-220 ${activeMega !== null ? 'is-open opacity-100 visible pointer-events-auto translate-y-0' : 'opacity-0 invisible pointer-events-none -translate-y-[6px]'}`}
            onMouseEnter={handlePanelEnter}
            onMouseLeave={handleMegaLeave}
          >
            {navItems.map((item, i) => (
              item.mega && (
                <div
                  key={i}
                  className={`wd-mega-panel ${activeMega === i ? 'is-active' : ''}`}
                >
                  <div className={`${item.mega.className || 'wd-mega-grid'}`} style={{ display: 'grid', gap: '24px 28px' }}>
                    {item.mega.content}
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 bg-black/60 z-[9997]" onClick={() => setMobileOpen(false)} />
      )}

      <div className={`fixed top-0 right-0 w-[min(320px,88vw)] h-screen bg-[#0a0a0c] border-l border-[rgba(255,255,255,0.08)] z-[9999] overflow-y-auto px-6 pt-24 pb-8 transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <ul className="wd-mobile-nav-links list-none p-0 m-0 mb-5">
          {navItems.map((item, i) => (
            <li key={i} className="border-b border-[rgba(255,255,255,0.06)]">
              {item.mega ? (
                <div className={`wd-mobile-accordion ${mobileAccordion === i ? 'is-open' : ''}`}>
                  <button
                    className="wd-mobile-accordion-trigger flex items-center justify-between w-full bg-none border-none text-white font-[inherit] text-[0.95rem] font-medium p-[16px_0] cursor-pointer text-left"
                    onClick={() => setMobileAccordion(mobileAccordion === i ? null : i)}
                  >
                    {item.label}
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className={`transition-transform duration-250 ${mobileAccordion === i ? 'rotate-180' : ''}`}>
                      <path d="M4 5.5L7 8.5L10 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <div className={`wd-mobile-accordion-panel ${mobileAccordion === i ? 'block' : 'hidden'}`}>
                    <div className="space-y-1 pb-4 pl-1">
                      <Link href="/webdev/" className="block text-[#e0e0e0] no-underline text-[0.88rem] font-medium py-2 px-3 rounded-lg hover:bg-[rgba(191,255,0,0.06)] hover:text-[#bfff00] transition-colors" onClick={() => setMobileOpen(false)}>Website &amp; App Development</Link>
                      <Link href="/mobileapp/" className="block text-[#8a8d93] no-underline text-[0.82rem] py-1.5 px-6 rounded-lg hover:bg-[rgba(191,255,0,0.06)] hover:text-[#bfff00] transition-colors" onClick={() => setMobileOpen(false)}>Mobile Apps</Link>
                      <Link href="/aiml/" className="block text-[#e0e0e0] no-underline text-[0.88rem] font-medium py-2 px-3 rounded-lg hover:bg-[rgba(191,255,0,0.06)] hover:text-[#bfff00] transition-colors" onClick={() => setMobileOpen(false)}>AI Automation</Link>
                      <Link href="/cloud/" className="block text-[#e0e0e0] no-underline text-[0.88rem] font-medium py-2 px-3 rounded-lg hover:bg-[rgba(191,255,0,0.06)] hover:text-[#bfff00] transition-colors" onClick={() => setMobileOpen(false)}>System Integration</Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link href={item.href} className="block text-white no-underline p-[16px_0] text-[0.95rem] font-medium" onClick={() => setMobileOpen(false)}>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <Link href="/Contact/" className="wd-mobile-cta block text-center bg-[#bfff00] text-black no-underline p-[16px_24px] rounded-[30px] text-[0.8rem] font-extrabold tracking-[1px] uppercase mt-6 hover:shadow-[0_0_20px_rgba(191,255,0,0.3)] transition-shadow" onClick={() => setMobileOpen(false)}>
          Book a Free Demo
        </Link>
      </div>
    </>
  )
}
