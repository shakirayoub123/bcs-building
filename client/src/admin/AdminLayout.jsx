import { useEffect, useState } from 'react'
import { Link, Navigate, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CalendarDays, ExternalLink, Loader2, FileText, Images, Inbox, Users, LayoutDashboard, LogOut, Megaphone, Menu, Package, PiggyBank, Settings, X,
} from 'lucide-react'
import { useAuth, useData } from '../store/store'
import { Logo } from '../components/ui'
import { cn } from '../lib/utils'

export const ADMIN_NAV = [
  ['/admin', 'Dashboard', LayoutDashboard],
  ['/admin/enquiries', 'Enquiries', Inbox],
  ['/admin/products', 'Products', Package],
  ['/admin/gallery', 'Gallery', Images],
  ['/admin/events', 'Events', CalendarDays],
  ['/admin/notices', 'Notices & tenders', FileText],
  ['/admin/announcements', 'News', Megaphone],
  ['/admin/leadership', 'Leadership', Users],
  ['/admin/savings', 'Savings table', PiggyBank],
  ['/admin/settings', 'Settings', Settings],
]

function Sidebar({ onNavigate }) {
  const { db } = useData()
  const { logout } = useAuth()
  const fresh = db.enquiries.filter((e) => e.status === 'new').length
  return (
    <div className="flex h-full flex-col bg-brand-950 text-white/70">
      <Link to="/admin" onClick={onNavigate} className="flex items-center gap-3 px-6 py-6">
        <Logo className="h-9 w-11" light />
        <div><div className="font-display text-sm font-bold text-white">BCS Admin</div><div className="text-[11px] text-white/50">Content manager</div></div>
      </Link>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {ADMIN_NAV.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} end={to === '/admin'} onClick={onNavigate}
            className={({ isActive }) => cn('group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
              isActive ? 'text-white' : 'hover:bg-white/5 hover:text-white')}>
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId="adminnav" className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 shadow-glow" transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }} />}
                <Icon className="relative h-[18px] w-[18px]" />
                <span className="relative flex-1">{label}</span>
                {label === 'Enquiries' && fresh > 0 && <span className="relative rounded-full bg-plum-400 px-2 py-0.5 text-[10px] font-bold text-white">{fresh}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="space-y-1 border-t border-white/10 p-3">
        <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-white/5 hover:text-white"><ExternalLink className="h-[18px] w-[18px]" />View website</a>
        <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-red-500/10 hover:text-red-300"><LogOut className="h-[18px] w-[18px]" />Log out</button>
      </div>
    </div>
  )
}

export default function AdminLayout() {
  const { authed, checked, user } = useAuth()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])
  if (!checked) return <div className="grid min-h-screen place-items-center bg-[#f5f7f4]"><Loader2 className="h-8 w-8 animate-spin text-brand-600" /></div>
  if (!authed) return <Navigate to="/admin/login" replace state={{ from: pathname }} />
  const current = ADMIN_NAV.find(([to]) => to === pathname) || ADMIN_NAV.find(([to]) => to !== '/admin' && pathname.startsWith(to))

  return (
    <div className="min-h-screen bg-[#f5f7f4]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block"><Sidebar /></aside>
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-ink/50 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside className="fixed inset-y-0 left-0 z-50 w-72 lg:hidden" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }}>
              <Sidebar onNavigate={() => setOpen(false)} />
              <button onClick={() => setOpen(false)} className="absolute right-3 top-6 grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-white" aria-label="Close menu"><X className="h-4 w-4" /></button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-ink/5 bg-white/80 px-4 backdrop-blur-xl sm:px-8">
          <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700 lg:hidden" aria-label="Open menu"><Menu className="h-5 w-5" /></button>
          <h1 className="font-display text-lg font-bold text-ink">{current?.[1] || 'Admin'}</h1>
          <div className="ml-auto flex items-center gap-3">
            <a href="/" target="_blank" rel="noreferrer" className="btn-outline hidden py-2 sm:inline-flex"><ExternalLink className="h-4 w-4" />Live site</a>
            <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 font-display text-sm font-bold text-white" title={user?.email}>{user?.email?.[0]?.toUpperCase() || 'A'}</div>
          </div>
        </header>
        <motion.main key={pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="p-4 sm:p-8">
          <Outlet />
        </motion.main>
      </div>
    </div>
  )
}
