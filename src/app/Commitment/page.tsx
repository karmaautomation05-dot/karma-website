import Link from 'next/link'
import { Shield, Clock, HeadphonesIcon, RefreshCw, ArrowRight } from 'lucide-react'

const commitments = [
  { icon: Shield, title: 'Quality Assurance', desc: 'Every deliverable undergoes rigorous testing and quality checks before deployment.' },
  { icon: Clock, title: 'On-Time Delivery', desc: 'We respect your timeline and ensure projects are delivered within agreed deadlines.' },
  { icon: HeadphonesIcon, title: '24/7 Support', desc: 'Our team is available around the clock to address your concerns and provide assistance.' },
  { icon: RefreshCw, title: 'Continuous Improvement', desc: 'We provide ongoing updates, optimizations, and enhancements even after launch.' },
]

export default function CommitmentPage() {
  return (
    <>
      <section className="pt-36 pb-20 max-md:pt-28 max-md:pb-14" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="mb-4">
            <span className="text-[#bfff00] text-[0.72rem] font-semibold tracking-[1.5px] uppercase">Our Commitment</span>
          </div>
          <h1 className="text-[3.5rem] max-md:text-[2.2rem] font-extrabold leading-[1.05] tracking-[-1.5px] text-white mb-6">
            What we stand for.
          </h1>
          <p className="text-[#8a8d93] text-[1.05rem] max-w-[620px] leading-relaxed mb-8">
            We are committed to delivering excellence in every project. Here is what you can expect when you work with Karma Automation.
          </p>
        </div>
      </section>

      <section className="pb-24 max-md:pb-16" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-6">
            {commitments.map((c, i) => (
              <div key={i} className="bg-[#0d0e11] border border-[rgba(255,255,255,0.05)] rounded-xl p-10 transition-all duration-300 hover:border-[rgba(191,255,0,0.2)]">
                <div className="w-14 h-14 rounded-xl bg-[rgba(191,255,0,0.08)] flex items-center justify-center mb-6">
                  <c.icon size={28} className="text-[#bfff00]" />
                </div>
                <h3 className="text-white text-[1.3rem] font-semibold mb-3">{c.title}</h3>
                <p className="text-[#8a8d93] text-[0.9rem] leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-[rgba(255,255,255,0.05)]" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5 text-center">
          <h2 className="text-white text-[2.2rem] max-md:text-[1.8rem] font-bold leading-[1.15] mb-4">
            Ready to work with a team that delivers?
          </h2>
          <p className="text-[#8a8d93] text-[0.95rem] max-w-[500px] mx-auto mb-8">
            Start your journey with Karma Automation today.
          </p>
          <Link href="/Contact/" className="wd-neon-btn text-black px-8 py-4 rounded-[40px] text-[0.75rem] font-extrabold tracking-[1.5px] uppercase no-underline inline-flex items-center gap-2 transition-all duration-300">
            Get Started <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  )
}
