import Link from 'next/link'

const projects = [
  {
    category: 'Healthcare',
    title: 'MedFemme',
    desc: 'Healthcare website built with Next.js featuring patient resources and appointment booking.',
    link: 'https://medfemme.in/',
    metrics: ['Next.js', 'Healthcare', 'Live Website'],
    bg: 'linear-gradient(145deg, rgba(0,229,255,0.08), rgba(0,0,0,0.3))'
  },
  {
    category: 'Healthcare',
    title: 'Bhargava Medical & Trauma Centre',
    desc: 'Multi-specialty hospital website built with Next.js featuring departmental info, emergency services & online consultation booking.',
    link: 'https://bmtckanpur.in/',
    metrics: ['Next.js', 'Multi-specialty', 'Live Website'],
    bg: 'linear-gradient(145deg, rgba(191,255,0,0.08), rgba(0,0,0,0.3))'
  },
  {
    category: 'Internal Tool',
    title: 'Hospital Dashboard',
    desc: 'Real-time web app for hospital admin — patient tracking, reporting & analytics.',
    metrics: ['Admin Dashboard', 'Analytics'],
    bg: 'linear-gradient(145deg, rgba(191,255,0,0.06), rgba(0,229,255,0.06))'
  },
  {
    category: 'Healthcare',
    title: 'Joint Clinic Kanpur',
    desc: 'Joint clinic website built with Next.js in the same patient-first style as MedFemme.',
    link: 'https://jointclinickanpur.com/',
    metrics: ['Next.js', 'Healthcare', 'Live Website'],
    bg: 'linear-gradient(145deg, rgba(0,229,255,0.08), rgba(0,0,0,0.3))'
  },
  {
    category: 'Healthcare',
    title: 'Bhargava Medicos',
    desc: 'Medical store platform with patient and admin views for managing medicine stock & transparent government-aligned pricing.',
    link: 'https://bhargavamedicos.in/',
    metrics: ['Pharmacy', 'Admin Portal', 'Live Website'],
    bg: 'linear-gradient(145deg, rgba(191,255,0,0.08), rgba(0,0,0,0.3))'
  },
  {
    category: 'Construction',
    title: 'Karma Infratech',
    desc: 'Corporate website for a construction firm undertaking government and PSU infrastructure projects.',
    metrics: ['Construction', 'Government & PSU'],
    bg: 'linear-gradient(145deg, rgba(191,255,0,0.06), rgba(0,229,255,0.06))'
  },
]

export default function FeaturedWork() {
  return (
    <section className="py-24" style={{ background: '#050505' }}>
      <div className="max-w-[1300px] mx-auto px-5">
        <div className="flex items-end justify-between mb-14">
          <div>
            <span className="text-[#bfff00] text-[0.72rem] font-semibold tracking-[1.5px] uppercase">Featured Work</span>
            <h2 className="text-white text-[2.2rem] font-bold leading-[1.15] mt-2">
              Some of our<br />
              recent projects.
            </h2>
          </div>
          <Link
            href="/Work/"
            className="text-[#bfff00] text-[0.85rem] font-semibold no-underline hover:underline hidden sm:inline"
          >
            View All Projects →
          </Link>
        </div>

        <div className="work-grid grid grid-cols-3 max-md:grid-cols-1 gap-[25px]">
          {projects.map((p, i) => (
            <div
              key={i}
              className="rounded-xl border border-[rgba(255,255,255,0.05)] p-8 transition-all duration-300 hover:border-[rgba(191,255,0,0.2)]"
              style={{ background: p.bg }}
            >
              <span className="text-[#bfff00] text-[0.68rem] font-semibold tracking-[1px] uppercase">{p.category}</span>
              <h4 className="text-white text-[1.1rem] font-semibold mt-3 mb-2">
                {p.link ? (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-white no-underline hover:text-[#bfff00] transition-colors">
                    {p.title} ↗
                  </a>
                ) : p.title}
              </h4>
              <p className="text-[#8a8d93] text-[0.85rem] mb-6">{p.desc}</p>
              <div className="flex gap-3 flex-wrap">
                {p.metrics.map((m, j) => (
                  <span key={j} className="text-[0.72rem] font-semibold px-3 py-1.5 rounded-full bg-[rgba(191,255,0,0.08)] text-[#bfff00] border border-[rgba(191,255,0,0.12)]">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Link
          href="/Work/"
          className="text-[#bfff00] text-[0.85rem] font-semibold no-underline hover:underline sm:hidden inline-block mt-8"
        >
          View All Projects →
        </Link>
      </div>
    </section>
  )
}
