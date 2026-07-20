import Link from 'next/link'
import { Network, ArrowRight, CheckCircle } from 'lucide-react'
import SystemLayoutParticles from '@/components/SystemLayoutParticles'

const capabilities = [
  { title: 'API Integration', desc: 'Seamlessly connect third-party services, payment gateways, and external APIs into your ecosystem.' },
  { title: 'WhatsApp Integration', desc: 'Business WhatsApp API integration for automated messaging, notifications, and customer communication.' },
  { title: 'Cloud & DevOps', desc: 'Infrastructure setup, containerization, CI/CD pipelines, and cloud-native deployments.' },
  { title: 'AWS & Azure', desc: 'Cloud architecture, migration, and managed services on AWS and Microsoft Azure.' },
  { title: 'Legacy Migration', desc: 'Modernize and migrate legacy on-premise systems to scalable cloud infrastructure.' },
  { title: 'CI/CD Automation', desc: 'Automated testing, building, and deployment pipelines for faster and reliable releases.' },
]

export default function CloudPage() {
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
                System Integration.
              </h1>
              <p className="text-[#8a8d93] text-[1.05rem] max-w-[560px] leading-relaxed mb-8">
                Seamless integration of APIs, third-party services, legacy systems, and cloud platforms. We unify your technology ecosystem.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link href="/Contact/" className="wd-neon-btn text-black px-8 py-4 rounded-[40px] text-[0.75rem] font-extrabold tracking-[1.5px] uppercase no-underline inline-flex items-center gap-2 transition-all duration-300">
                  Book a Free Demo <ArrowRight size={14} />
                </Link>
              </div>
            </div>
            <div className="bg-[#0d0e11] border border-[rgba(255,255,255,0.05)] rounded-xl overflow-hidden h-[320px] max-lg:h-[250px] max-md:h-[200px]">
              <SystemLayoutParticles />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-[rgba(255,255,255,0.05)]" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <h2 className="text-white text-[2.2rem] max-md:text-[1.8rem] font-bold leading-[1.15] mb-4">Capabilities</h2>
          <p className="text-[#8a8d93] text-[0.95rem] max-w-[560px] mb-12">
            Connect, automate, and scale your infrastructure with our integration expertise.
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
