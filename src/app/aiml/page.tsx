import Link from 'next/link'
import { Cpu, ArrowRight, CheckCircle } from 'lucide-react'
import AiLayoutParticles from '@/components/AiLayoutParticles'

const capabilities = [
  { title: 'Chatbots & Assistants', desc: 'AI-powered conversational interfaces for customer support, lead generation, and internal operations.' },
  { title: 'Workflow Automation', desc: 'Automate repetitive tasks and complex workflows with intelligent process orchestration.' },
  { title: 'Predictive Analytics', desc: 'Leverage machine learning models to forecast trends, behavior, and business outcomes.' },
  { title: 'ML Integration', desc: 'Integrate machine learning capabilities into existing applications and business systems.' },
  { title: 'n8n Automation', desc: 'Visual workflow automation using n8n — connect apps, APIs, and services without code.' },
  { title: 'Data Processing', desc: 'Transform raw data into actionable insights with automated processing pipelines.' },
]

export default function AimlPage() {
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
                AI Automation.
              </h1>
              <p className="text-[#8a8d93] text-[1.05rem] max-w-[560px] leading-relaxed mb-8">
                Intelligent automation solutions that streamline your business operations. From chatbots to workflow automation, we help you work smarter.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link href="/Contact/" className="wd-neon-btn text-black px-8 py-4 rounded-[40px] text-[0.75rem] font-extrabold tracking-[1.5px] uppercase no-underline inline-flex items-center gap-2 transition-all duration-300">
                  Book a Free Demo <ArrowRight size={14} />
                </Link>
              </div>
            </div>
            <div className="bg-[#0d0e11] border border-[rgba(255,255,255,0.05)] rounded-xl overflow-hidden h-[320px] max-lg:h-[250px] max-md:h-[200px]">
              <AiLayoutParticles />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-[rgba(255,255,255,0.05)]" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <h2 className="text-white text-[2.2rem] max-md:text-[1.8rem] font-bold leading-[1.15] mb-4">Capabilities</h2>
          <p className="text-[#8a8d93] text-[0.95rem] max-w-[560px] mb-12">
            From chatbots to predictive analytics — our AI solutions drive real business value.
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
