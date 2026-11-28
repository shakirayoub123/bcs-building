import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, X } from 'lucide-react'
import { api } from '../lib/api'
import {
  defaultSettings,
  defaultProducts,
  defaultGallery,
  defaultEvents,
  defaultAnnouncements,
  defaultSavings,
  defaultNotices,
  defaultLeadership,
} from '../data/seedFallback'

// Built-in fallback content so the public site still loads if the backend is offline or waking up.
const fallback = () => ({
  settings: defaultSettings,
  products: defaultProducts,
  gallery: defaultGallery,
  events: defaultEvents,
  announcements: defaultAnnouncements,
  savings: defaultSavings,
  notices: defaultNotices,
  leadership: defaultLeadership,
  enquiries: [],
})

export const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4)

const DataCtx = createContext(null)
const ToastCtx = createContext(null)
const AuthCtx = createContext(null)

export function AppProvider({ children }) {
  const [db, setDb] = useState(fallback)
  const [status, setStatus] = useState('loading') // loading | ready | offline
  const [user, setUser] = useState(null)
  const [authChecked, setAuthChecked] = useState(false)
  const [toasts, setToasts] = useState([])

  const toast = useCallback((message, type = 'success') => {
    const id = uid()
    setToasts((t) => [...t, { id, message, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000)
  }, [])

  const loadContent = useCallback(async () => {
    setStatus((s) => (s === 'offline' ? 'loading' : s))
    try {
      const content = await api('/content')
      setDb((d) => ({ ...d, ...content }))
      setStatus('ready')
    } catch {
      setStatus('offline')
    }
  }, [])

  const loadEnquiries = useCallback(async () => {
    const enquiries = await api('/enquiries')
    setDb((d) => ({ ...d, enquiries }))
  }, [])

  useEffect(() => { loadContent() }, [loadContent])
  useEffect(() => {
    api('/auth/me')
      .then(({ user }) => { setUser(user); return user ? loadEnquiries() : null })
      .catch(() => setUser(null))
      .finally(() => setAuthChecked(true))
  }, [loadEnquiries])

  // If any admin call reports the session expired, drop back to the login screen.
  const guard = useCallback(async (p) => {
    try { return await p } catch (e) {
      if (e.status === 401) setUser(null)
      throw e
    }
  }, [])

  const data = useMemo(() => ({
    db,
    status,
    reload: loadContent,
    async upsert(col, item) {
      const { id, createdAt, updatedAt, ...body } = item
      const saved = await guard(id
        ? api(`/c/${col}/${id}`, { method: 'PUT', body })
        : api(`/c/${col}`, { method: 'POST', body }))
      setDb((d) => ({ ...d, [col]: id ? d[col].map((x) => (x.id === id ? saved : x)) : [saved, ...d[col]] }))
      return saved
    },
    async remove(col, id) {
      if (col === 'enquiries') await guard(api(`/enquiries/${id}`, { method: 'DELETE' }))
      else await guard(api(`/c/${col}/${id}`, { method: 'DELETE' }))
      setDb((d) => ({ ...d, [col]: d[col].filter((x) => x.id !== id) }))
    },
    async move(col, id, dir) {
      const list = await guard(api(`/c/${col}/${id}/move`, { method: 'POST', body: { dir } }))
      setDb((d) => ({ ...d, [col]: list }))
    },
    async resetCollection(col) {
      const list = await guard(api(`/c/${col}/reset`, { method: 'POST', body: {} }))
      setDb((d) => ({ ...d, [col]: list }))
    },
    async saveSettings(patch) {
      const settings = await guard(api('/settings', { method: 'PUT', body: patch }))
      setDb((d) => ({ ...d, settings }))
      return settings
    },
    async setEnquiryStatus(id, status) {
      const e = await guard(api(`/enquiries/${id}`, { method: 'PUT', body: { status } }))
      setDb((d) => ({ ...d, enquiries: d.enquiries.map((x) => (x.id === id ? e : x)) }))
      return e
    },
    async addEnquiry(body) {
      await api('/enquiries', { method: 'POST', body })
    },
    async restore(backup) {
      await guard(api('/restore', { method: 'POST', body: backup }))
      await loadContent(); await loadEnquiries()
    },
    async resetAll() {
      await guard(api('/reset-all', { method: 'POST', body: {} }))
      await loadContent(); await loadEnquiries()
    },
  }), [db, status, guard, loadContent, loadEnquiries])

  const auth = useMemo(() => ({
    user,
    authed: !!user,
    checked: authChecked,
    async login(email, password) {
      const { user } = await api('/auth/login', { method: 'POST', body: { email, password } })
      setUser(user)
      await loadEnquiries().catch(() => {})
      return user
    },
    async logout() {
      await api('/auth/logout', { method: 'POST', body: {} }).catch(() => {})
      setUser(null)
      setDb((d) => ({ ...d, enquiries: [] }))
    },
    async updateCredentials(body) {
      const { user } = await guard(api('/auth/credentials', { method: 'PUT', body }))
      setUser(user)
      return user
    },
  }), [user, authChecked, loadEnquiries, guard])

  return (
    <ToastCtx.Provider value={toast}>
      <AuthCtx.Provider value={auth}>
        <DataCtx.Provider value={data}>{children}</DataCtx.Provider>
      </AuthCtx.Provider>
      <Toaster toasts={toasts} dismiss={(id) => setToasts((t) => t.filter((x) => x.id !== id))} />
    </ToastCtx.Provider>
  )
}

function Toaster({ toasts, dismiss }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:right-6 sm:items-end">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-ink/5 bg-white p-4 shadow-lift"
          >
            {t.type === 'error'
              ? <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
              : <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />}
            <p className="flex-1 text-sm font-medium text-ink">{t.message}</p>
            <button onClick={() => dismiss(t.id)} className="text-ink-mute hover:text-ink" aria-label="Dismiss">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export const useData = () => useContext(DataCtx)
export const useToast = () => useContext(ToastCtx)
export const useAuth = () => useContext(AuthCtx)
