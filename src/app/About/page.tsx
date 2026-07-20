import Link from 'next/link'
import { ArrowRight, Target, Cpu, BarChart3, Users, Quote, Eye } from 'lucide-react'

const reasons = [
  { icon: Users, title: 'Client-First Mindset', desc: 'Solutions built around your goals, not generic templates. We understand your unique challenges and craft personalized strategies.' },
  { icon: Cpu, title: 'Modern AI Stack', desc: 'Practical, scalable technology that delivers real results. We use cutting-edge tools that are proven to work.' },
  { icon: BarChart3, title: 'Measurable Results', desc: 'Performance over promises. Every solution we deliver comes with clear metrics and tangible outcomes.' },
  { icon: Target, title: 'Collaborative Approach', desc: 'We work with you, not just for you. Your team is part of the process from day one.' },
]

export default function AboutPage() {
  return (
    <>
      <section className="pt-36 pb-20 max-md:pt-28 max-md:pb-14" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="mb-4">
            <span className="text-[#bfff00] text-[0.72rem] font-semibold tracking-[1.5px] uppercase">About Us</span>
          </div>
          <h1 className="text-[3.5rem] max-md:text-[2.2rem] font-extrabold leading-[1.05] tracking-[-1.5px] text-white mb-6">
            About Karma<br />Automation.
          </h1>
          <p className="text-[#8a8d93] text-[1.05rem] max-w-[620px] leading-relaxed">
            Technology-first agency dedicated to intelligent automation.
          </p>
        </div>
      </section>

      <section className="py-20 border-t border-[rgba(255,255,255,0.05)]" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-16 items-start">
            <div>
              <span className="text-[#bfff00] text-[0.72rem] font-semibold tracking-[1.5px] uppercase">Our Mission</span>
              <h2 className="text-white text-[2.2rem] max-md:text-[1.8rem] font-bold leading-[1.15] mt-3 mb-6">
                The future of business is intelligently automated.
              </h2>
              <p className="text-[#8a8d93] text-[0.95rem] leading-relaxed mb-4">
                At Karma Automation, we believe the future of business isnt just digital — its intelligently automated. We transform the way businesses operate by leveraging smart AI systems that act as intelligent digital partners.
              </p>
              <p className="text-[#8a8d93] text-[0.95rem] leading-relaxed mb-6">
                We specialize in building AI-powered solutions that free teams from manual work so they can focus on creativity, strategy, and growth.
              </p>
              <ul className="list-none p-0 space-y-3">
                {[
                  'Reduce manual workload',
                  'Increase accuracy and speed',
                  'Improve decision-making with data',
                  'Enable smarter scaling of operations',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#e0e0e0] text-[0.9rem]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#bfff00] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#0d0e11] border border-[rgba(255,255,255,0.05)] rounded-xl p-10">
              <Quote size={32} className="text-[#bfff00] opacity-30 mb-4" />
              <p className="text-[#e0e0e0] text-[0.95rem] leading-relaxed mb-6 italic">
                Karma Automations was born from a simple belief — that technology should work for people, not overwhelm them.
              </p>
              <p className="text-[#8a8d93] text-[0.85rem] leading-relaxed mb-4">
                As businesses grow, so does complexity. Repetitive tasks, fragmented workflows, and manual processes quietly slow progress. I started Karma Automation to solve exactly this problem.
              </p>
              <p className="text-[#8a8d93] text-[0.85rem] leading-relaxed mb-4">
                My focus has always been on applied AI — not buzzwords, not hype — but solutions that deliver real, measurable impact. Whether it is automating workflows, building AI-driven tools, or designing intelligent systems, every project is an opportunity to make technology work harder for people.
              </p>
              <p className="text-[#8a8d93] text-[0.85rem] leading-relaxed mb-6">
                At Karma Automation, we do not chase trends. We build systems that last.
              </p>
              <div className="border-t border-[rgba(255,255,255,0.05)] pt-4">
                <p className="text-white text-[0.9rem] font-semibold">— Ujjwal Aggarwal</p>
                <p className="text-[#bfff00] text-[0.78rem]">Founder, Karma Automation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-[rgba(255,255,255,0.05)]" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="mb-4">
            <span className="text-[#bfff00] text-[0.72rem] font-semibold tracking-[1.5px] uppercase">Why Choose Us</span>
          </div>
          <h2 className="text-white text-[2.2rem] max-md:text-[1.8rem] font-bold leading-[1.15] mb-12">
            Why choose Karma Automation?
          </h2>
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-6">
            {reasons.map((r, i) => (
              <div key={i} className="bg-[#0d0e11] border border-[rgba(255,255,255,0.05)] rounded-xl p-8 transition-all duration-300 hover:border-[rgba(191,255,0,0.2)]">
                <div className="w-12 h-12 rounded-lg bg-[rgba(191,255,0,0.08)] flex items-center justify-center mb-5">
                  <r.icon size={24} className="text-[#bfff00]" />
                </div>
                <h3 className="text-white text-[1.1rem] font-semibold mb-3">{r.title}</h3>
                <p className="text-[#8a8d93] text-[0.85rem] leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-[rgba(255,255,255,0.05)]" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="bg-[#0d0e11] border border-[rgba(191,255,0,0.1)] rounded-xl p-12 max-md:p-8 text-center">
            <Eye size={36} className="text-[#bfff00] mx-auto mb-5" />
            <span className="text-[#bfff00] text-[0.72rem] font-semibold tracking-[1.5px] uppercase">Our Vision</span>
            <h2 className="text-white text-[2rem] max-md:text-[1.5rem] font-bold leading-[1.2] mt-4 mb-4 max-w-[700px] mx-auto">
              A future where businesses spend less time on repetitive work — and more time on what truly matters: innovation, creativity, and human connection.
            </h2>
            <Link href="/Contact/" className="wd-neon-btn text-black px-8 py-4 rounded-[40px] text-[0.75rem] font-extrabold tracking-[1.5px] uppercase no-underline inline-flex items-center gap-2 transition-all duration-300 mt-4">
              Work With Us <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
