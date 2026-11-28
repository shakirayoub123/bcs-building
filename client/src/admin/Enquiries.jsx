import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Inbox, Mail, MessageCircle, Phone, Search, Trash2 } from 'lucide-react'
import { useData, useToast } from '../store/store'
import { Empty, Modal } from '../components/ui'
import { Confirm } from './CrudPage'
import { cn, download, fmtDate, timeAgo } from '../lib/utils'

export const STATUS = {
  new: { label: 'New', cls: 'bg-plum-100 text-plum-700' },
  contacted: { label: 'Contacted', cls: 'bg-amber-100 text-amber-700' },
  closed: { label: 'Closed', cls: 'bg-brand-100 text-brand-700' },
}

export default function Enquiries() {
  const { db, setEnquiryStatus, remove } = useData()
  const toast = useToast()
  const [tab, setTab] = useState('all')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(null)
  const [del, setDel] = useState(null)

  const counts = useMemo(() => ({
    all: db.enquiries.length,
    ...Object.fromEntries(Object.keys(STATUS).map((k) => [k, db.enquiries.filter((e) => e.status === k).length])),
  }), [db.enquiries])

  const list = db.enquiries.filter((e) => (tab === 'all' || e.status === tab) &&
    (!q || `${e.name} ${e.phone} ${e.email} ${e.interest} ${e.message}`.toLowerCase().includes(q.toLowerCase())))

  const setStatus = async (e, status) => {
    try {
      await setEnquiryStatus(e.id, status)
      setOpen((o) => (o && o.id === e.id ? { ...o, status } : o))
      toast(`Marked as ${STATUS[status].label.toLowerCase()}.`)
    } catch (ex) { toast(ex.message, 'error') }
  }

  const exportCsv = () => {
    const cols = ['createdAt', 'name', 'phone', 'email', 'interest', 'message', 'status', 'source']
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
    const csv = [cols.join(','), ...db.enquiries.map((e) => cols.map((c) => esc(e[c])).join(','))].join('\n')
    download(`bcs-enquiries-${new Date().toISOString().slice(0, 10)}.csv`, csv, 'text/csv')
  }

  const wa = (phone) => { const d = phone.replace(/\D/g, '').replace(/^0+/, ''); return `https://wa.me/${d.length === 10 ? '91' + d : d}` }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold">Enquiries</h2>
          <p className="text-sm text-ink-mute">Call-back requests from the website forms.</p>
        </div>
        <button onClick={exportCsv} disabled={!db.enquiries.length} className="btn-outline"><Download className="h-4 w-4" />Export CSV</button>
      </div>

      <div className="card flex flex-col gap-3 p-3 lg:flex-row lg:items-center">
        <div className="scrollbar-none flex gap-1 overflow-x-auto rounded-2xl bg-sand-50 p-1">
          {[['all', 'All'], ...Object.entries(STATUS).map(([k, v]) => [k, v.label])].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={cn('relative shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition', tab === k ? 'text-ink' : 'text-ink-mute hover:text-ink')}>
              {tab === k && <motion.span layoutId="enqtab" className="absolute inset-0 rounded-xl bg-white shadow-soft" />}
              <span className="relative">{l} <span className="text-ink-mute">({counts[k]})</span></span>
            </button>
          ))}
        </div>
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute" />
          <input className="input border-transparent bg-sand-50 pl-11" placeholder="Search name, phone, message…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>

      {list.length ? (
        <div className="card overflow-hidden">
          <div className="hidden grid-cols-[1.4fr_1fr_1.2fr_auto_auto] gap-4 border-b border-ink/5 bg-sand-50 px-6 py-3 text-xs font-bold uppercase tracking-wider text-ink-mute md:grid">
            <span>Name</span><span>Phone</span><span>Interest</span><span>Received</span><span className="w-24">Status</span>
          </div>
          <AnimatePresence initial={false}>
            {list.map((e) => (
              <motion.button layout key={e.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, height: 0 }}
                onClick={() => setOpen(e)}
                className="grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-b border-ink/5 px-4 py-4 text-left transition last:border-0 hover:bg-sand-50 md:grid-cols-[1.4fr_1fr_1.2fr_auto_auto] md:px-6">
                <span className="flex min-w-0 items-center gap-3">
                  {e.status === 'new' && <span className="h-2 w-2 shrink-0 rounded-full bg-plum-500" />}
                  <span className="truncate font-semibold">{e.name}</span>
                </span>
                <span className="text-sm text-ink-soft md:order-none">{e.phone}</span>
                <span className="col-span-2 truncate text-sm text-ink-mute md:col-span-1">{e.interest || 'General enquiry'}</span>
                <span className="text-xs text-ink-mute md:text-sm">{timeAgo(e.createdAt)}</span>
                <span className={cn('chip w-24 justify-center', STATUS[e.status]?.cls)}>{STATUS[e.status]?.label}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <Empty icon={Inbox} title={db.enquiries.length ? 'No matching enquiries' : 'No enquiries yet'} text={db.enquiries.length ? 'Try another tab or search.' : 'When visitors submit the call-back form on the website, their details show up here.'} />
      )}

      <Modal open={!!open} onClose={() => setOpen(null)} className="max-w-lg">
        {open && (
          <div className="p-7">
            <span className={cn('chip', STATUS[open.status]?.cls)}>{STATUS[open.status]?.label}</span>
            <h3 className="mt-3 font-display text-2xl font-bold">{open.name}</h3>
            <p className="text-sm text-ink-mute">{fmtDate(open.createdAt, { dateStyle: 'medium', timeStyle: 'short' })} · via {open.source}</p>
            <dl className="mt-6 space-y-3 rounded-2xl bg-sand-50 p-5 text-sm">
              {[['Phone', open.phone], ['Email', open.email], ['Interest', open.interest]].filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4"><dt className="text-ink-mute">{k}</dt><dd className="break-all text-right font-semibold">{v}</dd></div>
              ))}
              {open.message && <div className="border-t border-ink/5 pt-3"><dt className="mb-1 text-ink-mute">Message</dt><dd className="whitespace-pre-line">{open.message}</dd></div>}
            </dl>
            <div className="mt-5 grid grid-cols-3 gap-2">
              <a href={`tel:${open.phone}`} className="btn-outline flex-col gap-1 py-3 text-xs"><Phone className="h-4 w-4 text-brand-600" />Call</a>
              <a href={wa(open.phone)} target="_blank" rel="noreferrer" className="btn-outline flex-col gap-1 py-3 text-xs"><MessageCircle className="h-4 w-4 text-brand-600" />WhatsApp</a>
              <a href={open.email ? `mailto:${open.email}` : undefined} aria-disabled={!open.email} className={cn('btn-outline flex-col gap-1 py-3 text-xs', !open.email && 'pointer-events-none opacity-40')}><Mail className="h-4 w-4 text-brand-600" />Email</a>
            </div>
            <p className="label mt-6">Update status</p>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(STATUS).map(([k, v]) => (
                <button key={k} onClick={() => setStatus(open, k)} className={cn('rounded-xl border px-3 py-2.5 text-sm font-semibold transition', open.status === k ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-ink/10 hover:bg-sand-50')}>{v.label}</button>
              ))}
            </div>
            <button onClick={() => setDel(open)} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:underline"><Trash2 className="h-4 w-4" />Delete enquiry</button>
          </div>
        )}
      </Modal>
      <Confirm open={!!del} title="Delete this enquiry?" text="It will be removed permanently." onCancel={() => setDel(null)}
        onConfirm={async () => { const d = del; setDel(null); try { await remove('enquiries', d.id); setOpen(null); toast('Enquiry deleted.') } catch (ex) { toast(ex.message, 'error') } }} />
    </div>
  )
}
