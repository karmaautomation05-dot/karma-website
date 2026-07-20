import Link from 'next/link'
import { Globe, Monitor, Smartphone, ShoppingCart, ArrowRight, CheckCircle } from 'lucide-react'
import WebsiteLayoutParticles from '@/components/WebsiteLayoutParticles'

const capabilities = [
  { title: 'React & Next.js', desc: 'Modern, performant frontend applications with server-side rendering and static generation.' },
  { title: 'Node.js Backend', desc: 'Scalable server-side APIs, microservices, and real-time applications.' },
  { title: 'E-commerce', desc: 'Custom online stores with payment integration, inventory management, and SEO.' },
  { title: 'CMS Development', desc: 'Headless CMS, custom dashboards, and content management systems.' },
  { title: 'Progressive Web Apps', desc: 'App-like experiences with offline support and push notifications.' },
  { title: 'Performance Optimization', desc: 'Lighthouse score optimization, lazy loading, and caching strategies.' },
]

export default function WebDevPage() {
  return (
    <>
      <section className="pt-36 pb-20 max-md:pt-28 max-md:pb-14" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="grid grid-cols-[1fr_0.9fr] max-lg:grid-cols-1 gap-12 items-center">
            <div>
              <div className="mb-4">
                <span className="text-[#bfff00] text-[0.72rem] font-semibold tracking-[1.5px] uppercase">Service</span>
              </div>
              <h1 className="text-[3.5rem] max-md:text-[2.2rem] font-extrabold leading-[1.05] tracking-[-1.5px] text-white mb-6">
                Website & App<br />Development.
              </h1>
              <p className="text-[#8a8d93] text-[1.05rem] max-w-[560px] leading-relaxed mb-8">
                Custom websites, web applications, and mobile apps built with modern technologies. 
                We use React, Next.js, Node.js, and cloud-native stacks to deliver fast, scalable, and secure digital products.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link href="/Contact/" className="wd-neon-btn text-black px-8 py-4 rounded-[40px] text-[0.75rem] font-extrabold tracking-[1.5px] uppercase no-underline inline-flex items-center gap-2 transition-all duration-300">
                  Book a Free Demo <ArrowRight size={14} />
                </Link>
                <Link href="/mobileapp/" className="text-white px-8 py-4 rounded-[40px] text-[0.75rem] font-extrabold tracking-[1.5px] uppercase no-underline inline-flex items-center gap-2 transition-all duration-300 border border-[rgba(255,255,255,0.15)] hover:border-[#bfff00] hover:text-[#bfff00]">
                  Mobile Apps <ArrowRight size={14} />
                </Link>
              </div>
            </div>
            <div className="bg-[#0d0e11] border border-[rgba(255,255,255,0.05)] rounded-xl overflow-hidden h-[320px] max-lg:h-[250px] max-md:h-[200px]">
              <WebsiteLayoutParticles />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-[rgba(255,255,255,0.05)]" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <h2 className="text-white text-[2.2rem] max-md:text-[1.8rem] font-bold leading-[1.15] mb-4">Capabilities</h2>
          <p className="text-[#8a8d93] text-[0.95rem] max-w-[560px] mb-12">
            From frontend to backend, we cover the full spectrum of modern web development.
          </p>
          <div className="grid grid-cols-3 max-md:grid-cols-1 max-lg:grid-cols-2 gap-[15px]">
            {capabilities.map((c, i) => (
              <div key={i} className="bg-[#0d0e11] border border-[rgba(255,255,255,0.05)] rounded-xl p-8 transition-all duration-300 hover:border-[rgba(191,255,0,0.2)]">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle size={18} className="text-[#bfff00] shrink-0" />
                  <h3 className="text-white text-[1.05rem] font-semibold">{c.title}</h3>
                </div>
                <p className="text-[#8a8d93] text-[0.85rem] leading-relaxed pl-[30px]">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
