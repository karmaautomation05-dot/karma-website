import ProcessTimeline from "@/components/ProcessTimeline"
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function ProcessPage() {
  return (
    <>
      <section className="pt-36 pb-10 max-md:pt-28" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="mb-4">
            <span className="text-[#bfff00] text-[0.72rem] font-semibold tracking-[1.5px] uppercase">Our Process</span>
          </div>
          <h1 className="text-[3.5rem] max-md:text-[2.2rem] font-extrabold leading-[1.05] tracking-[-1.5px] text-white mb-6">
            How we work.
          </h1>
          <p className="text-[#8a8d93] text-[1.05rem] max-w-[560px] leading-relaxed">
            A clear, structured process that takes your project from concept to launch and beyond.
          </p>
        </div>
      </section>
      <ProcessTimeline />
      <section className="py-20 border-t border-[rgba(255,255,255,0.05)]" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5 text-center">
          <h2 className="text-white text-[2.2rem] max-md:text-[1.8rem] font-bold leading-[1.15] mb-4">
            Ready to get started?
          </h2>
          <p className="text-[#8a8d93] text-[0.95rem] max-w-[500px] mx-auto mb-8">
            Let us walk you through our process and build something great together.
          </p>
          <Link href="/Contact/" className="wd-neon-btn text-black px-8 py-4 rounded-[40px] text-[0.75rem] font-extrabold tracking-[1.5px] uppercase no-underline inline-flex items-center gap-2 transition-all duration-300">
            Start Your Project <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  )
}
