import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Building2, CheckCircle2, Globe2, Network, Quote, Recycle } from 'lucide-react'
import { PageHero, Reveal, SectionHeading } from '../components/ui'
import { LeaderCard, SavingsTable } from '../components/site'
import { useData } from '../store/store'
import { AIMS, RESEARCH, TIMELINE } from '../data/defaults'
import { CtaBand } from './Home'

export default function About() {
  const { db } = useData()
  const { hash } = useLocation()
  const dignitaries = db.leadership.filter((l) => l.group === 'Dignitary')
  const directors = db.leadership.filter((l) => l.group === 'Director')
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 400)
    return () => clearTimeout(t)
  }, [hash])
  return (
    <>
      <PageHero eyebrow="About us" title="Lab to Land, since 1990" image="/images/image51.jpg"
        text="A centre for promoting cost-effective, eco-friendly construction technology and materials in Jammu & Kashmir." />

      {/* Story */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Our story" title="Why Building Centre Srinagar exists" />
            <Reveal className="space-y-5 text-ink-soft">
              <p className="lead-text">In 1988 the Government of India and HUDCO launched the <b className="text-ink">“Lab to Land”</b> programme, creating a national network of Building Centres. More than 700 have since been set up, and they have become ideal vehicles for technology transfer and durable, low-cost material production.</p>
              <p>Rising construction costs made the case for a centre in Srinagar. It was promoted jointly by the State Government and HUDCO under the Union Ministry of Housing & Urban Development, with technical support from BMTPC, and registered under the Societies Registration Act in <b className="text-ink">October 1990</b>. Today it is one of the leading functional centres in north India.</p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img src="/images/image54.jpg" alt="" className="aspect-[3/4] w-full rounded-3xl object-cover shadow-lift" />
              <img src="/images/image4.jpg" alt="" className="mt-12 aspect-[3/4] w-full rounded-3xl object-cover shadow-lift" />
            </div>
            <div className="absolute -bottom-6 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl bg-white p-5 shadow-lift sm:w-auto">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-600 text-white"><Building2 /></div>
                <div><p className="font-display text-2xl font-bold">₹1,820 crore+</p><p className="text-xs text-ink-mute">built nationwide with Building Centre technologies</p></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-sand-50 py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading center eyebrow="Milestones" title="Three decades of affordable building" />
          <div className="relative mx-auto max-w-3xl">
            <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-brand-200 via-brand-400 to-brand-200 sm:left-1/2" />
            {TIMELINE.map(([y, t], i) => (
              <Reveal key={y} delay={i * 0.05} className={`relative mb-10 flex gap-6 pl-14 sm:w-1/2 sm:pl-0 ${i % 2 ? 'sm:ml-auto sm:pl-12' : 'sm:pr-12 sm:text-right'}`}>
                <span className={`absolute left-[13px] top-2 h-4 w-4 rounded-full border-4 border-sand-50 bg-brand-500 ring-4 ring-brand-100 ${i % 2 ? 'sm:-left-2' : 'sm:-right-2 sm:left-auto'}`} />
                <div className="w-full rounded-3xl bg-white p-6 shadow-soft">
                  <p className="font-display text-xl font-bold text-brand-700">{y}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Aims */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Mission" title="Aims and objectives" text="What the Centre sets out to do for builders, artisans and families across the region." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AIMS.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 4) * 0.06} className="group relative overflow-hidden rounded-3xl border border-ink/5 bg-white p-6 shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-lift">
                <span className="font-display text-5xl font-extrabold text-brand-100 transition group-hover:text-brand-200">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 font-display text-lg font-bold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-mute">{d}</p>
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-500 transition duration-500 group-hover:scale-x-100" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="scroll-mt-24 bg-sand-50 py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading center eyebrow="Administration & governance" title="Hon’ble dignitaries & leadership"
            text="Guiding urban development, sustainable housing and architectural innovation across the Union Territory of Jammu & Kashmir." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dignitaries.map((l, i) => <LeaderCard key={l.id} l={l} index={i} />)}
          </div>
          {directors.length > 0 && (
            <Reveal className="mt-14 rounded-[2rem] border border-ink/5 bg-white/60 p-5 sm:p-8">
              <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-display text-2xl font-bold">Directors: Building Centres (Jammu & Srinagar)</h3>
                  <p className="mt-1 text-sm text-ink-mute">Executive heads leading technical operations, execution and training wings.</p>
                </div>
                <span className="chip self-start bg-brand-50 text-brand-700"><Network className="h-3.5 w-3.5" />Technical Directorate</span>
              </div>
              <div className="grid gap-5 lg:grid-cols-2">
                {directors.map((l, i) => <LeaderCard key={l.id} l={l} index={i} wide />)}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Savings table */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Potential savings" title="Innovative vs conventional options"
            text="An illustrative list of innovative materials and techniques, and the savings they offer over conventional construction." />
          <SavingsTable />
        </div>
      </section>

      {/* Research + recognition */}
      <section className="relative overflow-hidden bg-brand-950 py-20 text-white sm:py-28">
        <div className="bg-grid-light absolute inset-0" />
        <div className="container-x relative grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading light eyebrow="Research & survey" title="Turning waste into building materials" text="Research and surveys carried out between 2021 and 2024." />
            <ul className="grid gap-3">
              {RESEARCH.map((r, i) => (
                <Reveal key={r} delay={i * 0.04} as="li" className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/85 backdrop-blur">
                  <Recycle className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />{r}
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <Reveal className="rounded-3xl bg-white p-8 text-ink">
              <Globe2 className="h-8 w-8 text-brand-600" />
              <h3 className="mt-4 font-display text-2xl font-bold">A model the world noticed</h3>
              <ul className="mt-5 space-y-3 text-sm text-ink-soft">
                {['Appreciated by SAARC and the UN Centre for Human Settlements (Habitat)', 'Included in the Best Practices Global 100 List 1998 of UNCHS (Habitat)', 'Seen as a major contributor to affordable housing and the Global Shelter Strategy', 'Over 3,10,854 artisans trained in cost-effective technologies', 'Savings of 15–40% over conventional costs'].map((x) => (
                  <li key={x} className="flex gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />{x}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="relative rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 p-8">
              <Quote className="h-10 w-10 text-white/30" />
              <p className="mt-3 font-display text-xl font-semibold leading-snug">The Centre is further focusing on the use of other waste materials that help control pollution and further soil erosion for future generations.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* C&D waste */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="overflow-hidden rounded-3xl"><motion.img whileHover={{ scale: 1.04 }} transition={{ duration: 0.8 }} src="/images/image37.jpg" alt="" className="aspect-[4/3] w-full object-cover" /></Reveal>
          <div>
            <SectionHeading className="!mb-6" eyebrow="Policy & strategy" title="Managing construction & demolition waste" />
            <Reveal className="space-y-4 text-ink-soft">
              <p>Rapid urbanisation in Jammu & Kashmir, with new buildings, roads, bridges and flyovers and the demolition of old structures, produces a huge amount of debris. At the same time, aggregates and sand are getting scarce and concrete and bricks are getting expensive.</p>
              <p>Building Centre Srinagar already runs its own small crushing equipment to recycle breakage and waste in its production section, and is working towards a fully equipped C&D waste recycling plant.</p>
            </Reveal>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
