import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight, Award, Boxes, BadgeCheck, CalendarDays, Factory, GraduationCap, HardHat, Hammer, Leaf, MessagesSquare,
  PiggyBank, Play, ShieldCheck, Sparkles, Timer, Truck,
} from 'lucide-react'
import { useData } from '../store/store'
import { Chips, Counter, Lightbox, Reveal, SectionHeading } from '../components/ui'
import { EnquiryForm, Estimator, LeaderCard, NoticeList, ProductCard, ProductModal, SavingsBars } from '../components/site'
import { FUNCTIONS, PRODUCT_CATEGORIES } from '../data/defaults'
import { fmtDate } from '../lib/utils'

const PARTNERS = ['HUDCO', 'BMTPC · Govt. of India', 'UN-Habitat Global 100', 'Swachh Bharat Mission', 'Smart City Srinagar', 'H&UDD · J&K', 'Lab to Land', 'National Network of Building Centres']

function Hero() {
  const { db } = useData()
  const s = db.settings
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2])
  const words = s.heroTitle.split(' ')

  return (
    <section ref={ref} className="relative isolate min-h-[100svh] overflow-hidden bg-brand-950 text-white">
      <motion.img style={{ y, scale }} src="/images/image53.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-950/85 to-brand-950/40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 via-transparent to-brand-950/60" />
      <div className="bg-grid-light absolute inset-0 -z-10 opacity-60" />
      <div className="absolute -left-20 top-1/3 -z-10 h-[28rem] w-[28rem] rounded-full bg-brand-500/25 blur-[120px]" />

      <div className="container-x grid min-h-[100svh] items-center gap-12 pb-16 pt-32 lg:grid-cols-12 lg:pt-36">
        <div className="lg:col-span-7">
          <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-white/90">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" /></span>
            Govt. of J&K · HUDCO · Serving since 1990
          </motion.span>
          <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {words.map((w, i) => (
              <motion.span key={i} className="mr-[0.25em] inline-block"
                initial={{ opacity: 0, y: 40, rotateX: -40 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}>
                {/\d/.test(w) ? <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">{w}</span> : w}
              </motion.span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{s.heroSubtitle}</motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.75 }} className="mt-8 flex flex-wrap gap-3">
            <a href="#materials" className="btn-primary px-6 py-3.5 text-base">Explore materials <ArrowRight className="h-4 w-4" /></a>
            <Link to="/gallery" className="btn-ghost px-6 py-3.5 text-base"><Play className="h-4 w-4" /> See our projects</Link>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            {[[BadgeCheck, 'Tested materials'], [HardHat, 'Trained artisans'], [ShieldCheck, 'Quality assured']].map(([I, t]) => (
              <div key={t} className="flex items-center gap-2.5 text-sm font-medium text-white/80"><I className="h-5 w-5 text-brand-400" />{t}</div>
            ))}
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5">
          <div className="absolute -right-3 -top-5 z-10 animate-float rounded-2xl bg-white px-4 py-3 text-ink shadow-lift sm:-right-6">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-mute">Save up to</p>
            <p className="font-display text-3xl font-extrabold text-brand-600">40%</p>
          </div>
          <div className="glass rounded-[2rem] p-6 shadow-2xl sm:p-8">
            <h2 className="font-display text-2xl font-bold">Talk to a building expert</h2>
            <p className="mb-6 mt-1 text-sm text-white/65">Free guidance on materials, rates and low-cost construction.</p>
            <EnquiryForm variant="glass" compact source="Home hero" />
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/50 lg:flex">
        Scroll
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/30 p-1"><motion.span animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="h-1.5 w-1.5 rounded-full bg-white/70" /></span>
      </motion.div>
    </section>
  )
}

function Marquee() {
  return (
    <div className="border-y border-ink/5 bg-sand-50 py-5">
      <div className="mask-fade-x flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12">
          {[...PARTNERS, ...PARTNERS].map((p, i) => (
            <span key={i} className="flex shrink-0 items-center gap-3 font-display text-sm font-semibold uppercase tracking-widest text-ink/40">
              <Sparkles className="h-4 w-4 text-brand-400" />{p}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function Stats() {
  const items = [
    { n: 35, suf: '+', label: 'Years serving Jammu & Kashmir', icon: Award },
    { n: 40, pre: '15–', suf: '%', label: 'Savings over conventional costs', icon: PiggyBank },
    { n: 3.1, dec: 1, suf: ' lakh+', label: 'Artisans trained across India', icon: GraduationCap },
    { n: 442, label: 'Building Centres functional nationwide', icon: Factory },
  ]
  return (
    <section className="relative bg-white py-20 sm:py-24">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={i * 0.08}
              className="group relative overflow-hidden rounded-3xl border border-ink/5 bg-gradient-to-b from-white to-sand-50 p-5 transition duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-7">
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-brand-100/60 transition duration-700 group-hover:scale-150" />
              <it.icon className="relative h-7 w-7 text-brand-600" />
              <p className="relative mt-5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                <Counter to={it.n} prefix={it.pre} suffix={it.suf} decimals={it.dec} />
              </p>
              <p className="relative mt-2 text-sm text-ink-mute">{it.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhatWeDo() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading className="!mb-8" eyebrow="Nirmithi Kendra · HUDD J&K" title="Technology transfer from Lab to Land"
            text="Building Centres in Srinagar and Jammu bridge the gap between architectural research and on-ground public infrastructure." />
          <Reveal className="space-y-4 text-ink-soft">
            <p>Jammu & Kashmir lies in seismic Zones IV and V, so our centres focus on lightweight, thermally insulated, earthquake-resistant and locally sourced building components.</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[[ShieldCheck, 'Seismic resilience', 'Zone IV & V compliant structural designs and retrofitting.'], [Leaf, 'Green materials', 'Fly ash bricks, hollow concrete blocks and low-carbon mortars.']].map(([I, t, d], i) => (
              <Reveal key={t} delay={i * 0.08} className="flex gap-4 rounded-3xl border border-ink/5 bg-white p-5 shadow-soft">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600"><I className="h-5 w-5" /></span>
                <div><h3 className="font-display font-bold">{t}</h3><p className="mt-1 text-sm text-ink-mute">{d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <Reveal className="mb-2 flex items-center gap-2 font-display text-lg font-bold"><Boxes className="h-5 w-5 text-brand-600" />Key functional domains</Reveal>
          {FUNCTIONS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1}
              className="group relative overflow-hidden rounded-3xl border border-ink/5 bg-gradient-to-br from-white to-sand-50 p-6 shadow-soft transition duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
              <span className="absolute -right-2 -top-6 font-display text-8xl font-extrabold text-brand-50 transition group-hover:text-brand-100">{i + 1}</span>
              <h3 className="relative font-display text-lg font-bold">{t}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-ink-mute">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Products() {
  const { db } = useData()
  const [params, setParams] = useSearchParams()
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const list = useMemo(() => db.products.filter((p) => cat === 'All' || p.category === cat), [db.products, cat])
  useEffect(() => {
    const id = params.get('item')
    if (!id) return
    setOpen(db.products.find((p) => p.id === id) || null)
    document.getElementById('materials')?.scrollIntoView()
  }, [params, db.products])
  const close = () => { setOpen(null); if (params.get('item')) setParams({}, { replace: true }) }
  return (
    <section id="materials" className="scroll-mt-20 bg-sand-50 py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading className="!mb-0" eyebrow="Our materials" title="Everything for a smarter, greener build" text="Made in our own production yard in Bemina, tested for strength and ready for your site. Tap any product for specifications." />
          <Reveal><Link to="/contact" className="btn-dark shrink-0">Ask for rates <ArrowRight className="h-4 w-4" /></Link></Reveal>
        </div>
        <Chips className="mb-8 mt-10" options={['All', ...PRODUCT_CATEGORIES]} value={cat} onChange={setCat} />
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => <ProductCard key={p.id} p={p} index={i} onOpen={setOpen} />)}
          </AnimatePresence>
        </motion.div>
      </div>
      <ProductModal product={open} onClose={close} />
    </section>
  )
}

function Notices() {
  const { db } = useData()
  const list = [...db.notices].sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 3)
  if (!list.length) return null
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading className="!mb-0" eyebrow="Public information" title="Notices, tenders & circulars" />
          <Reveal><Link to="/announcements" className="btn-outline shrink-0">All notices <ArrowRight className="h-4 w-4" /></Link></Reveal>
        </div>
        <Reveal><NoticeList items={list} /></Reveal>
      </div>
    </section>
  )
}

function LeadershipStrip() {
  const { db } = useData()
  const list = db.leadership.filter((l) => l.group === 'Dignitary')
  if (!list.length) return null
  return (
    <section className="bg-sand-50 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading center eyebrow="Administration & governance" title="Hon’ble dignitaries & leadership" text="Guiding urban development, sustainable housing and architectural innovation across the Union Territory of Jammu & Kashmir." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((l, i) => <LeaderCard key={l.id} l={l} index={i} />)}
        </div>
        <Reveal className="mt-10 text-center"><Link to="/about#leadership" className="btn-outline">Meet our directors <ArrowRight className="h-4 w-4" /></Link></Reveal>
      </div>
    </section>
  )
}

function Why() {
  const cards = [
    { icon: PiggyBank, title: 'Save 15–40%', text: 'Proven savings over conventional construction on foundations, walls, roofs and frames.', cls: 'lg:col-span-2 bg-gradient-to-br from-brand-600 to-brand-800 text-white', dark: true },
    { icon: Leaf, title: 'Eco-friendly', text: 'Fly ash, recycled C&D waste and unburnt blocks reduce pollution and soil erosion.' },
    { icon: Timer, title: 'Faster builds', text: 'Pre-cast walls go up 100 ft in 3 days. Blocks lay faster than bricks.' },
    { icon: GraduationCap, title: 'Trained artisans', text: 'Masons and carpenters trained in modern, cost-effective techniques.' },
    { icon: ShieldCheck, title: 'Tested quality', text: 'Standardised modular practices backed by testing and quality control.', cls: 'lg:col-span-2' },
  ]
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="Why BCS" title="Built on 35 years of Lab-to-Land know-how" text="A Government centre that turns research into affordable, durable homes for the people of Jammu & Kashmir." />
          <Reveal className="relative hidden overflow-hidden rounded-3xl lg:block">
            <img src="/images/image56.jpg" alt="House built with BCS blocks" className="aspect-[4/5] w-full object-cover" />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/90 p-4 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">Real project</p>
              <p className="text-sm font-semibold text-ink">Private house in BCS hollow & solid blocks</p>
            </div>
          </Reveal>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3 lg:content-center">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}
              className={`group rounded-3xl border border-ink/5 p-7 transition duration-500 hover:-translate-y-1 hover:shadow-lift ${c.cls || 'bg-white shadow-soft'}`}>
              <div className={`grid h-12 w-12 place-items-center rounded-2xl transition duration-500 group-hover:rotate-6 group-hover:scale-110 ${c.dark ? 'bg-white/15' : 'bg-brand-50 text-brand-600'}`}>
                <c.icon className="h-6 w-6" />
              </div>
              <h3 className={`mt-6 font-display text-xl font-bold ${c.dark ? 'text-white' : 'text-ink'}`}>{c.title}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${c.dark ? 'text-white/75' : 'text-ink-mute'}`}>{c.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Savings() {
  const { db } = useData()
  const top = [...db.savings].sort((a, b) => parseFloat(String(b.saving).split(/[–-]/).pop()) - parseFloat(String(a.saving).split(/[–-]/).pop())).slice(0, 7)
  return (
    <section className="relative overflow-hidden bg-brand-950 py-20 text-white sm:py-28">
      <div className="bg-grid-light absolute inset-0" />
      <div className="absolute -right-40 top-20 h-[30rem] w-[30rem] rounded-full bg-brand-600/20 blur-[120px]" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading light eyebrow="Savings" title="How much could you save?" text="Typical savings of innovative technologies against conventional options, taken from our technical catalogue." />
          <Reveal><SavingsBars items={top} /></Reveal>
        </div>
        <Reveal delay={0.15}><Estimator /></Reveal>
      </div>
    </section>
  )
}

function Projects() {
  const { db } = useData()
  const projects = db.gallery.filter((g) => g.category === 'Projects')
  const [idx, setIdx] = useState(null)
  if (!projects.length) return null
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading className="!mb-0" eyebrow="Built with BCS" title="Real buildings. Real savings." text="Schools, homes and boundary walls across Kashmir, built with materials from our yard." />
          <Reveal><Link to="/gallery" className="btn-outline shrink-0">Open gallery <ArrowRight className="h-4 w-4" /></Link></Reveal>
        </div>
        <div className="mt-12 grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:auto-rows-[260px] lg:grid-cols-4">
          {projects.slice(0, 4).map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}
              className={`${i === 0 ? 'sm:col-span-2 sm:row-span-2' : ''} ${i === 3 ? 'lg:col-span-2' : ''}`}>
              <button onClick={() => setIdx(i)} className="group relative block h-full w-full overflow-hidden rounded-3xl bg-sand-100 text-left">
                <img src={p.image} alt={p.caption} loading="lazy" className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <p className="absolute inset-x-0 bottom-0 p-5 text-sm font-semibold text-white transition duration-500 sm:p-6 sm:text-base">{p.caption}</p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox items={projects} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} />
    </section>
  )
}

function Process() {
  const steps = [
    { icon: MessagesSquare, t: 'Consult', d: 'Tell us your plot, budget and plans. Our engineers suggest the right technology.' },
    { icon: Hammer, t: 'Choose materials', d: 'Pick blocks, frames, pavers or pre-cast units from our tested range.' },
    { icon: Truck, t: 'Production & supply', d: 'We produce at the Bemina yard and supply to your site.' },
    { icon: HardHat, t: 'Build with experts', d: 'Trained artisans and on-site guidance for a quality finish.' },
  ]
  return (
    <section className="bg-sand-50 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading center eyebrow="How it works" title="From idea to finished build in four steps" />
        <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-brand-300 to-transparent lg:block" />
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.1} className="relative rounded-3xl bg-white p-7 text-center shadow-soft">
              <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
                <s.icon className="h-8 w-8" />
                <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-ink font-display text-xs font-bold text-white">{i + 1}</span>
              </div>
              <h3 className="mt-6 font-display text-lg font-bold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-mute">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Latest() {
  const { db } = useData()
  const ann = [...db.announcements].sort((a, b) => (b.pinned - a.pinned) || String(b.date).localeCompare(String(a.date))).slice(0, 3)
  const ev = db.events.slice(0, 2)
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-2">
        <div>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div><span className="eyebrow">Latest</span><h2 className="h-section mt-3 !text-3xl">News & announcements</h2></div>
            <Link to="/announcements" className="shrink-0 text-sm font-semibold text-brand-700 hover:underline">All news →</Link>
          </div>
          <div className="space-y-3">
            {ann.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.08}>
                <Link to="/announcements" className="group flex gap-5 rounded-3xl border border-ink/5 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift">
                  <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-brand-50 text-center">
                    <div className="leading-none">
                      <div className="font-display text-xl font-bold text-brand-700">{fmtDate(a.date, { month: 'short' })}</div>
                      <div className="text-xs font-semibold text-ink-mute">{fmtDate(a.date, { year: 'numeric' })}</div>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-600">{a.tag}</span>
                    <h3 className="mt-0.5 font-display font-semibold text-ink transition group-hover:text-brand-700">{a.title}</h3>
                    <p className="mt-1 line-clamp-1 text-sm text-ink-mute">{a.body}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div><span className="eyebrow">Programmes</span><h2 className="h-section mt-3 !text-3xl">Training & events</h2></div>
            <Link to="/events" className="shrink-0 text-sm font-semibold text-brand-700 hover:underline">All events →</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {ev.map((e, i) => (
              <Reveal key={e.id} delay={i * 0.1}>
                <Link to="/events" className="group block overflow-hidden rounded-3xl bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                  <div className="aspect-[4/3] overflow-hidden"><img src={e.image} alt={e.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" /></div>
                  <div className="p-5">
                    <span className="chip bg-brand-50 text-brand-700"><CalendarDays className="h-3 w-3" />{e.date ? fmtDate(e.date) : e.type}</span>
                    <h3 className="mt-3 font-display font-semibold">{e.title}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function CtaBand() {
  const { db } = useData()
  return (
    <section className="pb-20 sm:pb-28">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 px-6 py-14 text-white sm:px-14 sm:py-20">
          <div className="bg-grid-light absolute inset-0" />
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-400/30 blur-3xl" />
          <div className="absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-plum-500/20 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-balance font-display text-3xl font-bold leading-tight sm:text-5xl">Planning a home, a wall or a project?</h2>
              <p className="mt-4 text-lg text-white/75">Visit our Bemina yard or call us. We’ll recommend the most economical technology for your build.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link to="/contact" className="btn-light px-7 py-4 text-base">Get a free quote <ArrowRight className="h-4 w-4" /></Link>
              <a href={`tel:${db.settings.phone}`} className="btn-ghost px-7 py-4 text-base">Call {db.settings.phone}</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <WhatWeDo />
      <Products />
      <Why />
      <Savings />
      <Projects />
      <Process />
      <Notices />
      <LeadershipStrip />
      <Latest />
      <CtaBand />
    </>
  )
}
