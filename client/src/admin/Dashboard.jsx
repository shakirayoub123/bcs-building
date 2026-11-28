import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, Images, Inbox, Megaphone, Package, Plus } from 'lucide-react'
import { useData } from '../store/store'
import { Counter, Reveal } from '../components/ui'
import { timeAgo } from '../lib/utils'
import { STATUS } from './Enquiries'

export default function Dashboard() {
  const { db } = useData()
  const fresh = db.enquiries.filter((e) => e.status === 'new').length
  const stats = [
    { label: 'New enquiries', n: fresh, icon: Inbox, to: '/admin/enquiries', cls: 'from-plum-500 to-plum-700' },
    { label: 'Products', n: db.products.length, icon: Package, to: '/admin/products', cls: 'from-brand-500 to-brand-700' },
    { label: 'Gallery photos', n: db.gallery.length, icon: Images, to: '/admin/gallery', cls: 'from-sky-500 to-sky-700' },
    { label: 'Events', n: db.events.length, icon: CalendarDays, to: '/admin/events', cls: 'from-amber-500 to-amber-700' },
  ]

  // enquiries per day, last 14 days
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (13 - i))
    const next = new Date(d); next.setDate(d.getDate() + 1)
    return { d, n: db.enquiries.filter((e) => { const t = new Date(e.createdAt); return t >= d && t < next }).length }
  })
  const max = Math.max(1, ...days.map((x) => x.n))

  return (
    <div className="space-y-6">
      <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-brand-950 p-6 text-white sm:p-8">
        <div className="bg-grid-light absolute inset-0" />
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-400/30 blur-2xl" />
        <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-white/70">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
            <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">Welcome back 👋</h2>
            <p className="mt-1 text-white/70">{fresh ? `You have ${fresh} new enquir${fresh === 1 ? 'y' : 'ies'} waiting.` : 'You’re all caught up on enquiries.'}</p>
          </div>
          <Link to="/admin/enquiries" className="btn-light self-start sm:self-auto">Open inbox <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05}>
            <Link to={s.to} className="group flex h-full flex-col rounded-3xl bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-lift sm:p-6">
              <span className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${s.cls} text-white shadow-soft`}><s.icon className="h-5 w-5" /></span>
              <p className="mt-4 font-display text-3xl font-bold"><Counter to={s.n} /></p>
              <p className="text-sm text-ink-mute">{s.label}</p>
            </Link>
          </Reveal>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Reveal className="card min-w-0 p-5 sm:p-6 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display font-bold">Recent enquiries</h3>
            <Link to="/admin/enquiries" className="text-sm font-semibold text-brand-700 hover:underline">View all</Link>
          </div>
          {db.enquiries.length ? (
            <ul className="divide-y divide-ink/5">
              {db.enquiries.slice(0, 6).map((e) => (
                <li key={e.id} className="flex items-center gap-4 py-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sand-100 font-display text-sm font-bold text-ink">{e.name?.[0]?.toUpperCase()}</div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{e.name} <span className="font-normal text-ink-mute">· {e.phone}</span></p>
                    <p className="truncate text-xs text-ink-mute">{e.interest || 'General enquiry'} · {timeAgo(e.createdAt)}</p>
                  </div>
                  <span className={`chip ${STATUS[e.status]?.cls}`}>{STATUS[e.status]?.label}</span>
                </li>
              ))}
            </ul>
          ) : <p className="py-10 text-center text-sm text-ink-mute">No enquiries yet. Submissions from the website forms will appear here.</p>}
        </Reveal>

        <div className="min-w-0 space-y-6">
          <Reveal className="card p-6">
            <h3 className="font-display font-bold">Enquiries, last 14 days</h3>
            <div className="mt-5 flex h-32 items-end gap-1.5">
              {days.map((x) => (
                <div key={x.d.toISOString()} className="group relative flex-1" title={`${x.d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}: ${x.n}`}>
                  <div className="w-full rounded-t-md bg-brand-500 transition-all group-hover:bg-brand-700" style={{ height: `${Math.max(4, (x.n / max) * 128)}px`, opacity: x.n ? 1 : 0.2 }} />
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[11px] text-ink-mute"><span>2 weeks ago</span><span>Today</span></div>
          </Reveal>
          <Reveal className="card p-6">
            <h3 className="mb-4 font-display font-bold">Quick actions</h3>
            <div className="grid grid-cols-2 gap-2">
              {[['Product', '/admin/products', Package], ['Photo', '/admin/gallery', Images], ['Event', '/admin/events', CalendarDays], ['Notice', '/admin/notices', Megaphone]].map(([l, to, I]) => (
                <Link key={l} to={`${to}?new=1`} className="flex items-center gap-2 rounded-2xl border border-ink/5 bg-sand-50 p-3 text-sm font-semibold transition hover:border-brand-200 hover:bg-brand-50">
                  <Plus className="h-4 w-4 text-brand-600" /><I className="h-4 w-4 text-ink-mute" />{l}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
