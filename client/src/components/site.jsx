import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, CalendarDays, Check, CheckCircle2, FileDown, Loader2, Mail, MapPin, Send } from 'lucide-react'
import { useData, useToast } from '../store/store'
import { ENQUIRY_INTERESTS } from '../data/defaults'
import { cn, fmtDate, initials, inr, lines, openFile, savingRange } from '../lib/utils'
import { Modal } from './ui'

const CAT_STYLE = {
  'Blocks & Bricks': 'bg-brand-50 text-brand-700',
  'Walls & Frames': 'bg-amber-50 text-amber-700',
  'Outdoors & Infra': 'bg-sky-50 text-sky-700',
  Sanitation: 'bg-plum-50 text-plum-700',
}
export const catClass = (c) => CAT_STYLE[c] || 'bg-sand-100 text-ink-soft'

/* ---------------- Enquiry form (saves to admin → Enquiries) ---------------- */
export function EnquiryForm({ variant = 'light', compact = false, source = 'Website', defaultInterest = '' }) {
  const { addEnquiry } = useData()
  const toast = useToast()
  const [f, setF] = useState({ name: '', phone: '', email: '', interest: defaultInterest, message: '' })
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const dark = variant === 'glass'
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }))

  const [trap, setTrap] = useState('') // honeypot: real people never see or fill this

  const submit = async (e) => {
    e.preventDefault()
    if (!f.name.trim() || !/^[0-9+\-\s()]{7,20}$/.test(f.phone.trim())) {
      toast('Please enter your name and a valid phone number.', 'error')
      return
    }
    setBusy(true)
    try {
      await addEnquiry({ ...f, source, website: trap })
      setDone(true)
      setF({ name: '', phone: '', email: '', interest: defaultInterest, message: '' })
    } catch (ex) {
      toast(ex.message, 'error')
    }
    setBusy(false)
  }

  const inp = cn('input', dark && 'border-white/15 bg-white/10 text-white placeholder:text-white/50 focus:border-brand-300 focus:ring-brand-400/20')

  if (done) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center py-8 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-brand-500 text-white shadow-glow"><Check className="h-8 w-8" /></div>
        <h3 className={cn('mt-5 font-display text-xl font-bold', dark ? 'text-white' : 'text-ink')}>Thank you! We’ll call you soon.</h3>
        <p className={cn('mt-2 text-sm', dark ? 'text-white/70' : 'text-ink-mute')}>Our building experts usually respond within one working day.</p>
        <button onClick={() => setDone(false)} className={cn('mt-5 text-sm font-semibold underline-offset-4 hover:underline', dark ? 'text-brand-300' : 'text-brand-700')}>Send another enquiry</button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <input type="text" name="website" value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <div className={cn('grid gap-3', !compact && 'sm:grid-cols-2')}>
        <input className={inp} placeholder="Your name *" value={f.name} onChange={set('name')} autoComplete="name" />
        <input className={inp} placeholder="Phone number *" value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" />
      </div>
      {!compact && <input className={inp} type="email" placeholder="Email (optional)" value={f.email} onChange={set('email')} autoComplete="email" />}
      <select className={cn(inp, !f.interest && (dark ? 'text-white/50' : 'text-ink-mute/70'))} value={f.interest} onChange={set('interest')}>
        <option value="">What are you building?</option>
        {(defaultInterest && !ENQUIRY_INTERESTS.includes(defaultInterest) ? [defaultInterest, ...ENQUIRY_INTERESTS] : ENQUIRY_INTERESTS)
          .map((x) => <option key={x} className="text-ink">{x}</option>)}
      </select>
      {!compact && <textarea className={cn(inp, 'min-h-[110px] resize-y')} placeholder="Tell us about your project: size, location, timeline…" value={f.message} onChange={set('message')} />}
      <button disabled={busy} className="btn-primary w-full py-3.5 text-base">
        {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <>Request a call back <Send className="h-4 w-4" /></>}
      </button>
      <p className={cn('text-center text-[11px]', dark ? 'text-white/50' : 'text-ink-mute')}>By submitting, you agree to be contacted by Building Centre Srinagar about your enquiry.</p>
    </form>
  )
}

/* ---------------- Product card + detail modal ---------------- */
export function ProductCard({ p, onOpen, index = 0 }) {
  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.04, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onOpen(p)}
      className="group flex flex-col overflow-hidden rounded-3xl border border-ink/5 bg-white text-left shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
        <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
        <span className={cn('chip absolute left-4 top-4 shadow-soft', catClass(p.category))}>{p.category}</span>
        <span className="absolute bottom-4 right-4 grid h-10 w-10 translate-y-3 place-items-center rounded-full bg-white text-ink opacity-0 shadow-soft transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-semibold text-ink">{p.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-mute">{p.short}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
          View details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </motion.button>
  )
}

export function ProductModal({ product: p, onClose }) {
  const specs = lines(p?.specs)
  const hl = lines(p?.highlights)
  return (
    <Modal open={!!p} onClose={onClose}>
      {p && (
        <div>
          <div className="relative aspect-[16/9] bg-sand-100 sm:aspect-[2/1]">
            <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            <div className="absolute bottom-0 p-6 sm:p-8">
              <span className={cn('chip', catClass(p.category))}>{p.category}</span>
              <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">{p.name}</h2>
            </div>
          </div>
          <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-5">
            <div className="md:col-span-3">
              <p className="leading-relaxed text-ink-soft">{p.description}</p>
              {hl.length > 0 && (
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {hl.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm font-medium text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />{h}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="md:col-span-2">
              {specs.length > 0 && (
                <div className="rounded-2xl bg-sand-50 p-5">
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-ink-mute">Specifications</h4>
                  <dl className="divide-y divide-ink/5 text-sm">
                    {specs.map((s) => {
                      const [k, ...v] = s.split(':')
                      return (
                        <div key={s} className="flex justify-between gap-4 py-2">
                          {v.length ? <><dt className="text-ink-mute">{k}</dt><dd className="text-right font-semibold text-ink">{v.join(':').trim()}</dd></> : <dd className="font-semibold text-ink">{s}</dd>}
                        </div>
                      )
                    })}
                  </dl>
                </div>
              )}
              <Link to={`/contact?interest=${encodeURIComponent(p.name)}`} onClick={onClose} className="btn-primary mt-4 w-full py-3.5">
                Enquire about this <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}

/* ---------------- Savings bars + estimator ---------------- */
export function SavingsBars({ items }) {
  return (
    <div className="space-y-5">
      {items.map((s, i) => {
        const [, max] = savingRange(s.saving)
        return (
          <div key={s.id}>
            <div className="mb-2 flex items-baseline justify-between gap-4 text-sm">
              <span className="font-medium text-white/90">{s.innovative}</span>
              <span className="shrink-0 font-display font-bold text-brand-300">{s.saving}%</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
              <motion.div initial={{ width: 0 }} whileInView={{ width: `${(max / 40) * 100}%` }} viewport={{ once: true }}
                transition={{ duration: 1.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-300" />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function Estimator() {
  const { db } = useData()
  const options = useMemo(() => [
    { id: 'mix', label: 'Mixed (all technologies)', saving: '15–40' },
    ...db.savings.map((s) => ({ id: s.id, label: `${s.innovative} (vs ${s.conventional})`, saving: s.saving })),
  ], [db.savings])
  const [budget, setBudget] = useState(1000000)
  const [opt, setOpt] = useState('mix')
  const sel = options.find((o) => o.id === opt) || options[0]
  const [lo, hi] = savingRange(sel.saving)

  return (
    <div className="rounded-3xl bg-white p-6 text-ink shadow-lift sm:p-8">
      <h3 className="font-display text-xl font-bold">Quick savings estimator</h3>
      <p className="mt-1 text-sm text-ink-mute">See what you could save on your walling and materials budget.</p>
      <div className="mt-6 space-y-5">
        <div>
          <div className="flex items-center justify-between">
            <label className="label mb-0">Budget</label>
            <span className="font-display text-lg font-bold text-ink">{inr(budget)}</span>
          </div>
          <input type="range" min={100000} max={10000000} step={50000} value={budget} onChange={(e) => setBudget(+e.target.value)}
            className="mt-3 w-full accent-brand-600" />
          <div className="flex justify-between text-[11px] text-ink-mute"><span>₹1 lakh</span><span>₹1 crore</span></div>
        </div>
        <div>
          <label className="label">Technology</label>
          <select className="input" value={opt} onChange={(e) => setOpt(e.target.value)}>
            {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
        </div>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-5 text-white">
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
          <p className="text-xs font-semibold uppercase tracking-wider text-white/70">Estimated savings</p>
          <motion.p key={`${budget}-${opt}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-1 font-display text-2xl font-bold sm:text-3xl">
            {inr((budget * lo) / 100)}{hi !== lo && <span className="text-white/80"> – {inr((budget * hi) / 100)}</span>}
          </motion.p>
          <p className="mt-1 text-xs text-white/70">{sel.saving}% saving · indicative only, actual savings depend on design, site and rates.</p>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Notices, leadership, savings table ---------------- */
const WING_STYLE = { 'Srinagar Wing': 'bg-brand-50 text-brand-700', 'Jammu Wing': 'bg-amber-50 text-amber-700', 'HUDD J&K UT': 'bg-sky-50 text-sky-700' }
export const wingClass = (w) => WING_STYLE[w] || 'bg-sand-100 text-ink-soft'

export function NoticeList({ items }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-ink/5 bg-white shadow-soft">
      <AnimatePresence initial={false} mode="popLayout">
        {items.map((n) => {
          const has = n.file || n.link
          return (
            <motion.div layout key={n.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col gap-4 border-b border-ink/5 p-5 transition last:border-0 hover:bg-sand-50 sm:flex-row sm:items-center sm:px-6">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className={cn('chip', wingClass(n.wing))}>{n.wing}</span>
                  <span className="chip bg-sand-100 text-ink-soft">{n.type}</span>
                  <span className="flex items-center gap-1 text-ink-mute"><CalendarDays className="h-3.5 w-3.5" />{fmtDate(n.date, { month: 'short', year: 'numeric' })}</span>
                  {n.isNew && <span className="chip animate-pulse bg-red-50 text-red-600">NEW</span>}
                </div>
                <h3 className="mt-2 font-semibold leading-snug text-ink">{n.title}</h3>
              </div>
              <button onClick={() => (n.file ? openFile(n.file) : window.open(n.link, '_blank', 'noopener'))} disabled={!has}
                className={cn('btn shrink-0 self-start py-2.5 sm:self-auto', has ? 'bg-brand-50 text-brand-700 hover:bg-brand-100' : 'bg-sand-100 text-ink-mute')}
                title={has ? 'Open notice' : 'Document will be uploaded soon'}>
                <FileDown className="h-4 w-4" />{has ? 'View notice' : 'Coming soon'}
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}

export function LeaderCard({ l, index = 0, wide = false }) {
  const Photo = (
    <div className={cn('relative shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-700 to-brand-950 shadow-soft', wide ? 'h-24 w-24' : 'mx-auto aspect-square w-32')}>
      {l.photo
        ? <img src={l.photo} alt={l.name} loading="lazy" className="h-full w-full object-cover object-top" />
        : <div className="grid h-full place-items-center font-display text-3xl font-bold text-white/90">{initials(l.name)}</div>}
    </div>
  )
  if (wide) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}
        className="flex flex-col gap-5 rounded-3xl border border-ink/5 bg-white p-6 shadow-soft sm:flex-row">
        {Photo}
        <div className="min-w-0">
          {l.wing && <span className={cn('chip', wingClass(l.wing))}><MapPin className="h-3 w-3" />{l.wing}</span>}
          <h3 className="mt-2 font-display text-xl font-bold">{l.name}</h3>
          <p className="text-sm font-semibold text-brand-700">{l.role}</p>
          <p className="mt-1 text-sm text-ink-mute">{l.org}</p>
          {l.photo && l.photoCredit && <p className="mt-1 text-[10px] text-ink-mute/70">{l.photoCredit}</p>}
          {l.email && <a href={`mailto:${l.email}`} className="mt-3 inline-flex items-center gap-1.5 border-t border-ink/5 pt-3 text-sm font-semibold text-ink hover:text-brand-700"><Mail className="h-4 w-4" />Contact office</a>}
        </div>
      </motion.div>
    )
  }
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-3xl border border-ink/5 bg-white p-6 text-center shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-lift">
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-brand-400 to-brand-700" />
      {Photo}
      <span className="chip mt-5 bg-amber-50 text-[10px] uppercase tracking-wider text-amber-700">{l.role}</span>
      <h3 className="mt-2 font-display text-lg font-bold">{l.name}</h3>
      <p className="text-xs font-medium text-ink-mute">{l.org}</p>
      {l.photo && l.photoCredit && <p className="mt-3 text-[10px] text-ink-mute/70">{l.photoCredit}</p>}
    </motion.div>
  )
}

export function SavingsTable() {
  const { db } = useData()
  const groups = {}
  db.savings.forEach((s) => { (groups[s.group] ||= []).push(s) })
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {Object.entries(groups).map(([g, rows]) => (
        <motion.div key={g} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className={cn('overflow-hidden rounded-3xl bg-white shadow-soft', rows.length > 4 && 'md:row-span-2')}>
          <div className="bg-brand-900 px-5 py-3 font-display text-sm font-bold uppercase tracking-wider text-white">{g}</div>
          <div className="divide-y divide-ink/5">
            {rows.map((r) => (
              <div key={r.id} className="flex items-center gap-4 px-5 py-3.5">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-ink">{r.innovative}</p>
                  <p className="text-sm text-ink-mute">instead of {r.conventional}</p>
                </div>
                <span className="shrink-0 rounded-full bg-brand-50 px-3 py-1 font-display text-sm font-bold text-brand-700">{r.saving}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
