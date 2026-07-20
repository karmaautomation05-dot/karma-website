'use client'

import { useState } from 'react'
import { Phone, Mail, Clock, MapPin, Send, CheckCircle, Calendar, Zap, Shield } from 'lucide-react'

const benefits = [
  { icon: Zap, text: 'Get a custom solution tailored to your business needs' },
  { icon: Calendar, text: 'Free 30-minute consultation — no commitment required' },
  { icon: Shield, text: 'Transparent pricing with no hidden charges' },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSending(true)
    const form = e.currentTarget
    const data = new FormData(form)
    const body = Object.fromEntries(data.entries())

    try {
      await fetch('https://formsubmit.co/ajax/karma.automation05@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      setSubmitted(true)
    } catch {
      setSubmitted(true)
    }
    setSending(false)
  }

  return (
    <>
      <section className="pt-36 pb-20 max-md:pt-28 max-md:pb-14" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="mb-4">
            <span className="text-[#bfff00] text-[0.72rem] font-semibold tracking-[1.5px] uppercase">Book a Free Demo</span>
          </div>
          <h1 className="text-[3.5rem] max-md:text-[2.2rem] font-extrabold leading-[1.05] tracking-[-1.5px] text-white mb-6">
            See what we can<br />build for you.
          </h1>
          <p className="text-[#8a8d93] text-[1.05rem] max-w-[560px] leading-relaxed">
            Tell us about your project and we will show you a live demo tailored to your business. No sales pitch — just results.
          </p>
        </div>
      </section>

      <section className="pb-24 max-md:pb-16" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="grid grid-cols-[1fr_0.85fr] max-lg:grid-cols-1 gap-14 items-start">
            <div>
              {submitted ? (
                <div className="bg-[#0d0e11] border border-[rgba(191,255,0,0.25)] rounded-xl p-12 text-center">
                  <div className="w-20 h-20 rounded-full bg-[rgba(191,255,0,0.1)] flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={36} className="text-[#bfff00]" />
                  </div>
                  <h3 className="text-white text-[1.5rem] font-bold mb-3">Demo Request Received!</h3>
                  <p className="text-[#8a8d93] text-[0.95rem] max-w-[400px] mx-auto mb-2">We will review your requirements and reach out within 24 hours to schedule your personalized demo.</p>
                  <p className="text-[#8a8d93] text-[0.85rem]">Questions? Call us at <a href="tel:+916392139577" className="text-[#bfff00] no-underline">+91 63921 39577</a></p>
                </div>
              ) : (
                <>
                  <div className="bg-[#0d0e11] border border-[rgba(255,255,255,0.05)] rounded-xl p-8 mb-6">
                    <h3 className="text-white text-[1.1rem] font-semibold mb-6">Request Your Free Demo</h3>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <input type="hidden" name="_subject" value="New Demo Booking from Karma Website" />
                      <div className="grid grid-cols-2 max-md:grid-cols-1 gap-5">
                        <div>
                          <label htmlFor="name" className="text-[#e0e0e0] text-[0.8rem] font-medium block mb-2">Your Name *</label>
                          <input id="name" name="name" required className="w-full bg-[#050505] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-white text-[0.9rem] outline-none focus:border-[#bfff00] transition-colors" placeholder="e.g. Rajesh Kumar" />
                        </div>
                        <div>
                          <label htmlFor="email" className="text-[#e0e0e0] text-[0.8rem] font-medium block mb-2">Email Address *</label>
                          <input id="email" name="email" type="email" required className="w-full bg-[#050505] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-white text-[0.9rem] outline-none focus:border-[#bfff00] transition-colors" placeholder="rajesh@company.com" />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="phone" className="text-[#e0e0e0] text-[0.8rem] font-medium block mb-2">Phone Number</label>
                        <input id="phone" name="phone" className="w-full bg-[#050505] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-white text-[0.9rem] outline-none focus:border-[#bfff00] transition-colors" placeholder="+91 63921 39577" />
                      </div>
                      <div>
                        <label htmlFor="company" className="text-[#e0e0e0] text-[0.8rem] font-medium block mb-2">Company / Business Name</label>
                        <input id="company" name="company" className="w-full bg-[#050505] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-white text-[0.9rem] outline-none focus:border-[#bfff00] transition-colors" placeholder="Your Business Name" />
                      </div>
                      <div>
                        <label htmlFor="service" className="text-[#e0e0e0] text-[0.8rem] font-medium block mb-2">Service Interested In</label>
                        <select id="service" name="service" className="w-full bg-[#050505] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-white text-[0.9rem] outline-none focus:border-[#bfff00] transition-colors">
                          <option value="" className="bg-[#0d0e11]">Select a service...</option>
                          <option value="website" className="bg-[#0d0e11]">Website & App Development</option>
                          <option value="ai-automation" className="bg-[#0d0e11]">AI Automation</option>
                          <option value="system-integration" className="bg-[#0d0e11]">System Integration</option>
                          <option value="mobile-app" className="bg-[#0d0e11]">Mobile App Development</option>
                          <option value="other" className="bg-[#0d0e11]">Other</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="message" className="text-[#e0e0e0] text-[0.8rem] font-medium block mb-2">Tell us about your project *</label>
                        <textarea id="message" name="message" rows={4} required className="w-full bg-[#050505] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-white text-[0.9rem] outline-none focus:border-[#bfff00] transition-colors resize-none" placeholder="What are you looking to build? What goals do you have? Any specific timeline?" />
                      </div>
                      <button type="submit" disabled={sending} className="w-full wd-neon-btn text-black px-8 py-4 rounded-[40px] text-[0.8rem] font-extrabold tracking-[1.5px] uppercase no-underline inline-flex items-center justify-center gap-2 transition-all duration-300 border-none cursor-pointer disabled:opacity-50">
                        {sending ? 'Sending...' : 'Book Your Free Demo'} <Send size={14} />
                      </button>
                    </form>
                  </div>
                </>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-[#0d0e11] border border-[rgba(255,255,255,0.05)] rounded-xl p-8">
                <h3 className="text-white text-[1.1rem] font-semibold mb-5">Why book a demo?</h3>
                <div className="space-y-4">
                  {benefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-[rgba(191,255,0,0.08)] flex items-center justify-center shrink-0">
                        <b.icon size={15} className="text-[#bfff00]" />
                      </div>
                      <p className="text-[#c0c2c8] text-[0.88rem] leading-relaxed">{b.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#0d0e11] border border-[rgba(255,255,255,0.05)] rounded-xl p-8">
                <h3 className="text-white text-[1.1rem] font-semibold mb-5">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone size={16} className="text-[#bfff00] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[#8a8d93] text-[0.72rem] uppercase tracking-[1px] mb-1">Call us</p>
                      <a href="tel:+916392139577" className="text-white text-[0.9rem] no-underline hover:text-[#bfff00] transition-colors">+91 63921 39577</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail size={16} className="text-[#bfff00] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[#8a8d93] text-[0.72rem] uppercase tracking-[1px] mb-1">Email</p>
                      <a href="mailto:karma.automation05@gmail.com" className="text-white text-[0.9rem] no-underline hover:text-[#bfff00] transition-colors">karma.automation05@gmail.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-[#bfff00] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[#8a8d93] text-[0.72rem] uppercase tracking-[1px] mb-1">Office</p>
                      <p className="text-white text-[0.85rem] leading-relaxed">Plot No. 7, G.T.Road, near Gandhi Gram Road, Ramadevi, Kanpur, UP 208007</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={16} className="text-[#bfff00] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[#8a8d93] text-[0.72rem] uppercase tracking-[1px] mb-1">Hours</p>
                      <p className="text-white text-[0.85rem]">Mon–Sat: 10AM–8PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
