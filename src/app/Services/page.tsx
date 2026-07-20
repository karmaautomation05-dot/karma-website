import Link from 'next/link'
import { Globe, Cpu, Network, ArrowRight, CheckCircle } from 'lucide-react'
import WebsiteLayoutParticles from '@/components/WebsiteLayoutParticles'
import AiLayoutParticles from '@/components/AiLayoutParticles'
import SystemLayoutParticles from '@/components/SystemLayoutParticles'

const services = [
  {
    title: 'Website & App Development',
    desc: 'Custom websites, web applications, and mobile apps built with modern technologies — React, Next.js, Node.js, and cloud-native stacks.',
    href: '/webdev/',
    icon: Globe,
    particleType: 'web' as const,
    features: ['React & Next.js', 'Node.js Backend', 'iOS & Android', 'Cross-Platform', 'E-commerce', 'PWAs'],
  },
  {
    title: 'AI Automation',
    desc: 'Intelligent automation solutions including chatbots, workflow automation, predictive analytics, and ML integration to streamline your business operations.',
    href: '/aiml/',
    icon: Cpu,
    particleType: 'ai' as const,
    features: ['WhatsApp Chatbot', 'AI Engine', 'Webhooks', 'Connectors', 'REST API', 'Workflow Automation'],
  },
  {
    title: 'System Integration',
    desc: 'Seamless integration of APIs, third-party services, legacy systems, and cloud platforms to create a unified technology ecosystem.',
    href: '/cloud/',
    icon: Network,
    particleType: 'system' as const,
    features: ['API Gateway', 'Cloud AWS', 'Database', 'DevOps CI/CD', 'Server Migration', 'Legacy Systems'],
  },
]

export default function ServicesPage() {
  return (
    <>
      <section className="pt-36 pb-20 max-md:pt-28 max-md:pb-14" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5 text-center">
          <span className="text-[#bfff00] text-[0.72rem] font-semibold tracking-[1.5px] uppercase">Our Services</span>
          <h1 className="text-[3.5rem] max-md:text-[2.2rem] font-extrabold leading-[1.05] tracking-[-1.5px] text-white mt-4 mb-6">
            What we deliver.
          </h1>
          <p className="text-[#8a8d93] text-[1.05rem] max-w-[620px] mx-auto leading-relaxed mb-12">
            Full-spectrum digital solutions — from web and mobile apps to AI automation and system integration. We build, automate, and scale.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/Contact/" className="wd-neon-btn text-black px-8 py-4 rounded-[40px] text-[0.75rem] font-extrabold tracking-[1.5px] uppercase no-underline inline-flex items-center gap-2 transition-all duration-300">
              Book a Free Demo <ArrowRight size={14} />
            </Link>
            <Link href="/Work/" className="border border-[rgba(255,255,255,0.15)] text-white px-8 py-4 rounded-[40px] text-[0.75rem] font-extrabold tracking-[1.5px] uppercase no-underline inline-flex items-center gap-2 transition-all duration-300 hover:border-[#bfff00] hover:text-[#bfff00]">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 max-md:py-14" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="flex flex-col gap-16">
            {services.map((s, i) => (
              <div key={i} className="grid grid-cols-[1fr_1fr] max-lg:grid-cols-1 gap-12 items-center border-t border-[rgba(255,255,255,0.05)] pt-14">
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-14 h-14 rounded-xl bg-[rgba(191,255,0,0.08)] flex items-center justify-center mb-5">
                    <s.icon size={28} className="text-[#bfff00]" />
                  </div>
                  <h2 className="text-white text-[2rem] max-md:text-[1.6rem] font-bold leading-[1.15] mb-4">{s.title}</h2>
                  <p className="text-[#8a8d93] text-[0.95rem] leading-relaxed mb-6">{s.desc}</p>
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {s.features.map((f, j) => (
                      <div key={j} className="flex items-center gap-2 text-[#e0e0e0] text-[0.85rem]">
                        <CheckCircle size={14} className="text-[#bfff00] shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                  <Link href={s.href} className="text-[#bfff00] text-[0.85rem] font-semibold no-underline inline-flex items-center gap-2 hover:underline">
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
                <div className={`${i % 2 === 1 ? 'lg:order-1' : ''} bg-[#0d0e11] border border-[rgba(255,255,255,0.05)] rounded-xl overflow-hidden min-h-[300px] max-lg:min-h-[200px] relative`}>
                  {s.particleType === 'web' ? <WebsiteLayoutParticles /> : s.particleType === 'ai' ? <AiLayoutParticles /> : <SystemLayoutParticles />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
