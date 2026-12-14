'use client'

const brands = [
  'Bhargava Medical & Trauma Centre', 'Medfemme', 'Joint Clinic Kanpur', 'Bhargava Medicos', 'Karma Infratech',
]

export default function TrustMarquee() {
  return (
    <section className="py-16 border-t border-b border-[rgba(255,255,255,0.05)]" style={{ background: '#050505' }}>
      <div className="max-w-[1300px] mx-auto px-5 mb-8">
        <p className="text-[#8a8d93] text-[0.85rem] font-medium text-center tracking-[0.5px]">
          Proudly serving our clients
        </p>
      </div>
      <div className="wd-marquee-track overflow-hidden">
        <div className="wd-marquee-inner inline-flex animate-[wd-marquee_40s_linear_infinite]">
          {[...brands, ...brands, ...brands, ...brands].map((brand, i) => (
            <div
              key={i}
              className="mx-12 flex items-center justify-center min-w-[140px]"
            >
              <span className="text-white/30 text-[1.4rem] font-bold tracking-[-0.5px] hover:text-white/50 transition-colors duration-300">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
