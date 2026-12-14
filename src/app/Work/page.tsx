import Link from 'next/link'
import { ArrowRight, ExternalLink } from 'lucide-react'

const projects = [
  {
    category: 'Healthcare',
    title: 'MedFemme',
    desc: 'Healthcare website built with Next.js featuring patient resources, appointment booking, and informational content.',
    link: 'https://medfemme.in/',
    tags: ['Next.js', 'Healthcare', 'Live Website'],
  },
  {
    category: 'Healthcare',
    title: 'Bhargava Medical & Trauma Centre',
    desc: 'Multi-specialty hospital website built with Next.js featuring departmental info, emergency services, and online consultation booking.',
    link: 'https://bmtckanpur.in/',
    tags: ['Next.js', 'Multi-specialty', 'Live Website'],
  },
  {
    category: 'Healthcare',
    title: 'Joint Clinic Kanpur',
    desc: 'Joint clinic website built with Next.js in the same patient-first style as MedFemme — doctor profiles, service information, and appointment booking.',
    link: 'https://jointclinickanpur.com/',
    tags: ['Next.js', 'Healthcare', 'Live Website'],
  },
  {
    category: 'Healthcare',
    title: 'Bhargava Medicos',
    desc: 'Medical store platform with separate patient and admin views for managing medicine stock, with transparent pricing in line with government directives.',
    link: 'https://bhargavamedicos.in/',
    tags: ['Next.js', 'Pharmacy', 'Admin Portal', 'Live Website'],
  },
  {
    category: 'Construction',
    title: 'Karma Infratech',
    desc: 'Corporate website for a construction firm that undertakes government and PSU infrastructure projects.',
    tags: ['Next.js', 'Construction', 'Government & PSU Projects'],
  },
  {
    category: 'Internal Tool',
    title: 'Hospital Dashboard',
    desc: 'Real-time web app for hospital administration — patient tracking, reporting, and analytics dashboard.',
    tags: ['Admin Dashboard', 'Analytics', 'Node.js'],
  },
  {
    category: 'Automation',
    title: 'WhatsApp Chatbot System',
    desc: 'AI-powered WhatsApp chatbot for automated customer support, appointment scheduling, and inquiries.',
    tags: ['Chatbot', 'WhatsApp API', 'AI'],
  },
]

export default function WorkPage() {
  return (
    <>
      <section className="pt-36 pb-20 max-md:pt-28 max-md:pb-14" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="mb-4">
            <span className="text-[#bfff00] text-[0.72rem] font-semibold tracking-[1.5px] uppercase">Our Work</span>
          </div>
          <h1 className="text-[3.5rem] max-md:text-[2.2rem] font-extrabold leading-[1.05] tracking-[-1.5px] text-white mb-6">
            Recent projects.
          </h1>
          <p className="text-[#8a8d93] text-[1.05rem] max-w-[560px] leading-relaxed">
            A selection of websites, apps, and automation systems we have built for our clients.
          </p>
        </div>
      </section>

      <section className="pb-24 max-md:pb-16" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5">
          <div className="wd-card-grid grid grid-cols-2 max-md:grid-cols-1 gap-[25px]">
            {projects.map((p, i) => (
              <div
                key={i}
                className="wd-project-card rounded-xl border border-[rgba(255,255,255,0.05)] p-8 bg-[#0d0e11]"
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <span className="text-[#bfff00] text-[0.68rem] font-semibold tracking-[1px] uppercase">{p.category}</span>
                <h3 className="text-white text-[1.2rem] font-semibold mt-3 mb-2">
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-white no-underline hover:text-[#bfff00] transition-colors inline-flex items-center gap-1">
                      {p.title} <ExternalLink size={12} />
                    </a>
                  ) : p.title}
                </h3>
                <p className="text-[#8a8d93] text-[0.85rem] mb-6">{p.desc}</p>
                <div className="flex gap-2 flex-wrap">
                  {p.tags.map((t, j) => (
                    <span key={j} className="text-[0.7rem] font-semibold px-3 py-1 rounded-full bg-[rgba(191,255,0,0.08)] text-[#bfff00] border border-[rgba(191,255,0,0.12)]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-[rgba(255,255,255,0.05)]" style={{ background: '#050505' }}>
        <div className="max-w-[1300px] mx-auto px-5 text-center">
          <h2 className="text-white text-[2.2rem] max-md:text-[1.8rem] font-bold leading-[1.15] mb-4">
            Want to work with us?
          </h2>
          <p className="text-[#8a8d93] text-[0.95rem] max-w-[500px] mx-auto mb-8">
            Tell us about your project and we will get back to you with a free proposal.
          </p>
          <Link href="/Contact/" className="wd-neon-btn text-black px-8 py-4 rounded-[40px] text-[0.75rem] font-extrabold tracking-[1.5px] uppercase no-underline inline-flex items-center gap-2 transition-all duration-300">
            Start Your Project <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  )
}
