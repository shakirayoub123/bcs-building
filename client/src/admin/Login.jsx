import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Eye, EyeOff, Loader2, Lock, LogIn, Mail } from "lucide-react"
import { useAuth } from '../store/store'
import { Logo } from '../components/ui'

export default function Login() {
  const { authed, login } = useAuth()
  const nav = useNavigate()
  const { state } = useLocation()
  const [u, setU] = useState('')
  const [p, setP] = useState('')
  const [show, setShow] = useState(false)
  const [err, setErr] = useState('')
  const [shake, setShake] = useState(0)
  const [busy, setBusy] = useState(false)

  if (authed) return <Navigate to={state?.from || '/admin'} replace />

  const submit = async (e) => {
    e.preventDefault()
    if (!u.trim() || !p) { setErr('Enter your email and password.'); setShake((s) => s + 1); return }
    setBusy(true)
    try {
      await login(u, p)
      nav(state?.from || '/admin', { replace: true })
    } catch (ex) {
      setErr(ex.message); setShake((s) => s + 1); setBusy(false)
    }
  }

  return (
    <div className="relative grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-brand-950 lg:block">
        <img src="/images/image53.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/60 to-brand-950/30" />
        <div className="bg-grid-light absolute inset-0" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Link to="/" className="flex items-center gap-3"><Logo className="h-12 w-14" light /><span className="font-display text-lg font-bold">Building Centre Srinagar</span></Link>
          <div>
            <h2 className="max-w-md font-display text-4xl font-bold leading-tight">Manage your website content in one place.</h2>
            <p className="mt-4 max-w-md text-white/70">Products, gallery, events, announcements and customer enquiries, updated instantly on the live site.</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center bg-sand-50 p-6">
        <motion.div key={shake} initial={{ opacity: 0, y: 20 }} animate={shake ? { x: [0, -10, 10, -6, 6, 0], opacity: 1, y: 0 } : { opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="w-full max-w-md">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-ink-mute hover:text-ink"><ArrowLeft className="h-4 w-4" />Back to website</Link>
          <div className="card p-8 sm:p-10">
            <Logo className="h-12 w-14 lg:hidden" />
            <h1 className="mt-4 font-display text-3xl font-bold lg:mt-0">Welcome back</h1>
            <p className="mt-1 text-sm text-ink-mute">Sign in to the BCS admin panel.</p>
            <form onSubmit={submit} className="mt-8 space-y-4">
              <div>
                <label className="label">Email</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute" />
                  <input type="email" className="input pl-11" placeholder="admin@bcs.local" value={u} onChange={(e) => { setU(e.target.value); setErr('') }} autoComplete="username" autoFocus />
                </div>
              </div>
              <div>
                <label className="label">Password</label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute" />
                  <input className="input px-11" type={show ? 'text' : 'password'} value={p} onChange={(e) => { setP(e.target.value); setErr('') }} autoComplete="current-password" />
                  <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-mute hover:text-ink" aria-label="Toggle password">
                    {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              {err && <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600">{err}</p>}
              <button disabled={busy} className="btn-primary w-full py-3.5 text-base">{busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <>Sign in <LogIn className="h-4 w-4" /></>}</button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
