import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, ArrowUp, Clock, ExternalLink, Mail, MapPin, Megaphone, Menu, Phone, UserRound, X } from 'lucide-react'
import { Logo } from './ui'
import { useData } from '../store/store'
import { cn, lines } from '../lib/utils'

export const NAV = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/gallery', 'Gallery'],
  ['/events', 'Events'],
  ['/announcements', 'Announcements'],
  ['/contact', 'Contact'],
]

/* Text size control (A- / A / A+) — a standard accessibility aid on Govt. sites */
const SIZES = { sm: '15px', md: '16px', lg: '17.5px' }
function useFontSize() {
  const [size, setSize] = useState(() => { try { return localStorage.getItem('bcs-font') || 'md' } catch { return 'md' } })
  useEffect(() => {
    document.documentElement.style.fontSize = SIZES[size] || SIZES.md
    try { localStorage.setItem('bcs-font', size) } catch { /* ignore */ }
  }, [size])
  return [size, setSize]
}

function TopBar({ hidden }) {
  const { db } = useData()
  const [size, setSize] = useFontSize()
  const ticker = db.notices.filter((n) => n.ticker || n.isNew)
  return (
    <div className={cn('overflow-hidden bg-brand-950/90 text-white/80 backdrop-blur transition-all duration-500', hidden ? 'h-0 opacity-0' : 'h-9 opacity-100')}>
      <div className="container-x flex h-9 items-center gap-3 text-xs">
        {ticker.length > 0 && (
          <Link to="/announcements" className="flex shrink-0 items-center gap-1.5 rounded-md bg-amber-500 px-2 py-0.5 font-bold uppercase tracking-wide text-brand-950">
            <Megaphone className="h-3.5 w-3.5" /><span className="hidden sm:inline">Latest updates</span>
          </Link>
        )}
        <div className="mask-fade-x relative min-w-0 flex-1 overflow-hidden">
          {ticker.length > 0 ? (
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
              {[0, 1].map((k) => (
                <div key={k} className="flex shrink-0 gap-10 pr-10" aria-hidden={k === 1}>
                  {ticker.map((n) => (
                    <Link key={n.id} to="/announcements" className="whitespace-nowrap hover:text-white">• {n.title}</Link>
                  ))}
                </div>
              ))}
            </div>
          ) : <span className="truncate">{db.settings.department}</span>}
        </div>
        <div className="hidden shrink-0 items-center gap-1 md:flex" role="group" aria-label="Text size">
          {[['sm', 'A-'], ['md', 'A'], ['lg', 'A+']].map(([k, l]) => (
            <button key={k} onClick={() => setSize(k)} aria-pressed={size === k}
              className={cn('grid h-6 min-w-6 place-items-center rounded px-1 font-bold transition', size === k ? 'bg-white text-brand-900' : 'hover:bg-white/15')}>{l}</button>
          ))}
        </div>
        <a href={`tel:${db.settings.phone}`} className="hidden shrink-0 items-center gap-1.5 hover:text-white lg:flex"><Phone className="h-3.5 w-3.5" />{db.settings.phone}</a>
      </div>
    </div>
  )
}

function Navbar() {
  const { db } = useData()
  const s = db.settings
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const solid = scrolled || open
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <TopBar hidden={scrolled} />
      <div className={cn('transition-all duration-500', solid ? 'bg-white/85 shadow-soft backdrop-blur-xl' : 'bg-transparent')}>
        <nav className="container-x flex h-[72px] items-center justify-between gap-4" aria-label="Main">
          <Link to="/" className="group flex min-w-0 items-center gap-3">
            <Logo className="h-10 w-12 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5" light={!solid} />
            <div className="min-w-0 leading-tight">
              <div className={cn('truncate font-display text-[15px] font-bold transition-colors sm:text-base', solid ? 'text-ink' : 'text-white')}>{s.siteName}</div>
              <div className={cn('truncate text-[11px] font-medium transition-colors', solid ? 'text-ink-mute' : 'text-white/60')}>Housing & Urban Development Dept. · J&K</div>
            </div>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map(([to, label]) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'}
                  className={({ isActive }) => cn('relative rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                    solid ? (isActive ? 'text-brand-700' : 'text-ink-soft hover:text-ink') : (isActive ? 'text-white' : 'text-white/70 hover:text-white'))}>
                  {({ isActive }) => (
                    <>
                      {isActive && <motion.span layoutId="navpill" className={cn('absolute inset-0 rounded-full', solid ? 'bg-brand-50' : 'bg-white/15')} transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                      <span className="relative">{label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <Link to="/contact" className="btn-primary hidden xl:inline-flex">Get a quote <ArrowRight className="h-4 w-4" /></Link>
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}
              className={cn('grid h-11 w-11 place-items-center rounded-xl transition lg:hidden', solid ? 'bg-brand-50 text-brand-700' : 'bg-white/15 text-white backdrop-blur')}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}
            className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-white lg:hidden">
            <ul className="container-x flex flex-col gap-1 py-6">
              {NAV.map(([to, label], i) => (
                <motion.li key={to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <NavLink to={to} end={to === '/'}
                    className={({ isActive }) => cn('flex items-center justify-between rounded-2xl px-4 py-4 font-display text-2xl font-semibold',
                      isActive ? 'bg-brand-50 text-brand-700' : 'text-ink hover:bg-sand-50')}>
                    {label}<ArrowRight className="h-5 w-5 opacity-40" />
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <div className="container-x space-y-3 pb-10">
              <Link to="/contact" className="btn-primary w-full py-4 text-base">Get a free consultation</Link>
              <a href={`tel:${s.phone}`} className="btn-outline w-full py-4 text-base"><Phone className="h-4 w-4" />Call {s.phone}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function Footer() {
  const { db } = useData()
  const s = db.settings
  const director = (wing) => db.leadership.find((l) => l.group === 'Director' && l.wing === wing)
  const portals = lines(s.portals).map((l) => l.split('|').map((x) => x.trim())).filter(([n, u]) => n && u)
  const dirs = [
    ['Srinagar Directorate', s.srinagarAddress, director('Srinagar Wing'), s.srinagarEmail],
    ['Jammu Directorate', s.jammuAddress, director('Jammu Wing'), s.jammuEmail],
  ]
  return (
    <footer className="relative overflow-hidden bg-brand-950 text-white/70">
      <div className="bg-grid-light absolute inset-0" />
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" />
      <div className="container-x relative pb-8 pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Logo className="h-12 w-14" light />
              <div>
                <div className="font-display text-lg font-bold text-white">{s.siteName}</div>
                <div className="text-xs text-white/50">Est. October 1990 · Nirmithi Kendra</div>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed">{s.tagline}. An autonomous technical organisation under the {s.department}.</p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />{s.address}</li>
              <li><a href={`tel:${s.phone}`} className="flex gap-2.5 hover:text-white"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />{s.phone}</a></li>
              <li><a href={`mailto:${s.email}`} className="flex gap-2.5 break-all hover:text-white"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />{s.email}</a></li>
              <li className="flex gap-2.5"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />{s.hours}</li>
            </ul>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <div>
              <h4 className="mb-4 text-sm font-semibold text-white">Explore</h4>
              <ul className="space-y-2.5 text-sm">
                {NAV.map(([to, l]) => <li key={to}><Link to={to} className="transition hover:text-brand-300">{l}</Link></li>)}
              </ul>
            </div>
            {dirs.map(([title, addr, d, email]) => (
              <div key={title}>
                <h4 className="mb-4 text-sm font-semibold text-white">{title}</h4>
                <ul className="space-y-3 text-sm">
                  {addr && <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />{addr}</li>}
                  {d && <li className="flex gap-2.5"><UserRound className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />{d.name}</li>}
                  {email && <li><a href={`mailto:${email}`} className="flex gap-2.5 hover:text-white"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" /><span>{email.split("@")[0]}@<wbr />{email.split("@")[1]}</span></a></li>}
                </ul>
              </div>
            ))}
            <div>
              <h4 className="mb-4 text-sm font-semibold text-white">Important portals</h4>
              <ul className="space-y-2.5 text-sm">
                {portals.map(([n, u]) => (
                  <li key={u}><a href={u} target="_blank" rel="noreferrer" className="flex items-start gap-2 transition hover:text-brand-300"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{n}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {s.siteName} · {s.department}</p>
          <Link to="/admin" className="hover:text-white">Admin login</Link>
        </div>
      </div>
    </footer>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-brand-400 via-brand-500 to-plum-400" />
}

function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 800)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.button initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-ink text-white shadow-lift transition hover:bg-brand-700">
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export function PublicLayout() {
  const { pathname } = useLocation()
  const { status, reload } = useData()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  if (status === 'offline') {
    return (
      <div className="grid min-h-screen place-items-center bg-brand-950 px-6 text-center text-white">
        <div className="flex flex-col items-center gap-4">
          <Logo className="h-20 w-24" light />
          <h1 className="font-display text-2xl font-bold">We’ll be right back</h1>
          <p className="max-w-sm text-white/70">The website can’t reach its server right now. Please try again in a moment.</p>
          <button onClick={reload} className="btn-primary mt-2">Try again</button>
        </div>
      </div>
    )
  }
  if (status === 'loading') {
    return (
      <div className="grid min-h-screen place-items-center bg-brand-950">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="flex flex-col items-center gap-5">
          <Logo className="h-20 w-24" light />
          <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10"><motion.div className="h-full w-1/3 rounded-full bg-brand-400" animate={{ x: ['-100%', '300%'] }} transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }} /></div>
        </motion.div>
      </div>
    )
  }
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-ink focus:shadow-lift">Skip to main content</a>
      <ScrollProgress />
      <Navbar />
      <motion.main id="main" key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
        <Outlet />
      </motion.main>
      <Footer />
      <BackToTop />
    </>
  )
}
