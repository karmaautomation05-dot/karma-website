import Link from 'next/link'

const steps = [
  { num: '01', title: 'Discover', desc: 'We understand your business & goals' },
  { num: '02', title: 'Plan', desc: 'We research, analyze & create a strategy' },
  { num: '03', title: 'Design', desc: 'We draft intuitive, UX/UI & prototypes' },
  { num: '04', title: 'Develop', desc: 'Clean code, scalable & secure solutions' },
  { num: '05', title: 'Launch', desc: 'Deployment & go-live with confidence' },
  { num: '06', title: 'Support', desc: 'Ongoing support & continuous growth' },
]

export default function ProcessTimeline() {
  return (
    <section className="py-24" style={{ background: '#050505' }}>
      <div className="max-w-[1300px] mx-auto px-5">
        <div className="mb-14">
          <div>
            <span className="text-[#bfff00] text-[0.72rem] font-semibold tracking-[1.5px] uppercase">Our Process</span>
            <h2 className="text-white text-[2.2rem] font-bold leading-[1.15] mt-2">
              A clear process.<br />
              Proven results.
            </h2>
          </div>
        </div>

        <div className="process-timeline-row grid grid-cols-3 max-md:grid-cols-1 max-md:grid-cols-2 gap-[30px] relative">
          {steps.map((s, i) => (
            <div key={i} className="relative pl-8 border-l border-[rgba(191,255,0,0.15)] max-md:border-l-0 max-md:pl-0 max-md:text-center">
              <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-[#bfff00] max-md:hidden" />
              <span className="text-[#bfff00] text-[0.72rem] font-bold tracking-[1px]">{s.num}</span>
              <h4 className="text-white text-[1.1rem] font-semibold mt-1 mb-2">{s.title}</h4>
              <p className="text-[#8a8d93] text-[0.85rem]">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
