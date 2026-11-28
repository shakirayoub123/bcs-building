import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUp, FileText, ImagePlus, Loader2, Pencil, Plus, RotateCcw, Search, Star, Trash2, Upload, UserRound } from 'lucide-react'
import { useData, useToast } from '../store/store'
import { Empty, Modal } from '../components/ui'
import { cn, compressImage, fmtDate, initials, openFile } from '../lib/utils'
import { uploadFile } from '../lib/api'
import {
  ANNOUNCEMENT_TAGS, EVENT_TYPES, GALLERY_CATEGORIES, LEADER_GROUPS, NOTICE_TYPES, NOTICE_WINGS, PRODUCT_CATEGORIES,
} from '../data/defaults'

/* ----- collection configs ----- */
export const CONFIGS = {
  products: {
    title: 'Products', singular: 'product', layout: 'grid', filterKey: 'category', filters: PRODUCT_CATEGORIES,
    search: ['name', 'short', 'category'], badge: (x) => x.category, titleOf: (x) => x.name, subOf: (x) => x.short, star: 'featured',
    fields: [
      { k: 'image', label: 'Photo', type: 'image', full: true },
      { k: 'name', label: 'Product name', required: true },
      { k: 'category', label: 'Category', type: 'select', options: PRODUCT_CATEGORIES, required: true },
      { k: 'short', label: 'Short summary (shown on cards)', type: 'textarea', rows: 2, full: true, required: true },
      { k: 'description', label: 'Full description', type: 'textarea', rows: 5, full: true },
      { k: 'specs', label: 'Specifications (one per line, “Label: value”)', type: 'textarea', rows: 5, hint: 'e.g. M15 strength: 60–65 kg/cm²' },
      { k: 'highlights', label: 'Highlights (one per line)', type: 'textarea', rows: 5 },
      { k: 'featured', label: 'Feature on home page', type: 'toggle', full: true },
    ],
  },
  gallery: {
    title: 'Gallery', singular: 'photo', layout: 'grid', filterKey: 'category', filters: GALLERY_CATEGORIES,
    search: ['caption', 'category'], badge: (x) => x.category, titleOf: (x) => x.caption, bulk: true,
    fields: [
      { k: 'image', label: 'Photo', type: 'image', full: true, required: true },
      { k: 'caption', label: 'Caption', full: true, required: true },
      { k: 'category', label: 'Category', type: 'select', options: GALLERY_CATEGORIES, required: true },
    ],
  },
  events: {
    title: 'Events', singular: 'event', layout: 'grid', filterKey: 'type', filters: EVENT_TYPES,
    search: ['title', 'description', 'location'], badge: (x) => x.type, titleOf: (x) => x.title, subOf: (x) => x.date ? fmtDate(x.date) : x.description,
    fields: [
      { k: 'image', label: 'Cover photo', type: 'image', full: true },
      { k: 'title', label: 'Title', full: true, required: true },
      { k: 'type', label: 'Type', type: 'select', options: EVENT_TYPES, required: true },
      { k: 'date', label: 'Date (optional)', type: 'date' },
      { k: 'location', label: 'Location', full: true },
      { k: 'description', label: 'Description', type: 'textarea', rows: 4, full: true },
    ],
  },
  announcements: {
    title: 'Announcements', singular: 'announcement', layout: 'list', filterKey: 'tag', filters: ANNOUNCEMENT_TAGS,
    search: ['title', 'body'], badge: (x) => x.tag, titleOf: (x) => x.title, subOf: (x) => `${fmtDate(x.date)} · ${x.body}`, star: 'pinned',
    fields: [
      { k: 'title', label: 'Title', full: true, required: true },
      { k: 'tag', label: 'Tag', type: 'select', options: ANNOUNCEMENT_TAGS, required: true },
      { k: 'date', label: 'Date', type: 'date', required: true },
      { k: 'body', label: 'Details', type: 'textarea', rows: 5, full: true, required: true },
      { k: 'pinned', label: 'Pin to top', type: 'toggle', full: true },
    ],
  },
  notices: {
    title: 'Notices & tenders', singular: 'notice', layout: 'list', filterKey: 'wing', filters: NOTICE_WINGS,
    search: ['title', 'type'], badge: (x) => `${x.wing} · ${x.type}`, titleOf: (x) => x.title,
    subOf: (x) => `${fmtDate(x.date)}${x.file ? ' · PDF attached' : x.link ? ' · Link attached' : ' · No document yet'}${x.ticker ? ' · In ticker' : ''}`, star: 'isNew', starLabel: 'NEW',
    fields: [
      { k: 'title', label: 'Notice title', type: 'textarea', rows: 2, full: true, required: true },
      { k: 'wing', label: 'Wing', type: 'select', options: NOTICE_WINGS, required: true },
      { k: 'type', label: 'Type', type: 'select', options: NOTICE_TYPES, required: true },
      { k: 'date', label: 'Date', type: 'date', required: true },
      { k: 'link', label: 'Or external link (e.g. e-procurement portal)', type: 'url' },
      { k: 'file', label: 'Notice document (PDF, up to 2 MB)', type: 'file', full: true },
      { k: 'isNew', label: 'Show “NEW” badge', type: 'toggle', full: true },
      { k: 'ticker', label: 'Show in the “Latest updates” ticker at the top of the site', type: 'toggle', full: true },
    ],
  },
  leadership: {
    title: 'Leadership', singular: 'person', layout: 'grid', filterKey: 'group', filters: LEADER_GROUPS,
    search: ['name', 'role', 'org'], badge: (x) => x.group, titleOf: (x) => x.name, subOf: (x) => x.role, imageKey: 'photo', portrait: true,
    fields: [
      { k: 'photo', label: 'Photo (optional, initials are shown otherwise)', type: 'image', full: true },
      { k: 'photoCredit', label: 'Photo credit (required for government / press photos)', full: true },
      { k: 'name', label: 'Full name', required: true },
      { k: 'group', label: 'Section', type: 'select', options: LEADER_GROUPS, required: true },
      { k: 'role', label: 'Designation', required: true },
      { k: 'wing', label: 'Wing (directors only)', type: 'select', options: ['Srinagar Wing', 'Jammu Wing'] },
      { k: 'org', label: 'Department / organisation', full: true },
      { k: 'email', label: 'Office email', type: 'email', full: true },
    ],
  },
  savings: {
    title: 'Savings table', singular: 'row', layout: 'list', filterKey: 'group', filters: ['Foundations', 'Walling', 'Roofing', 'Others'],
    search: ['innovative', 'conventional'], badge: (x) => x.group, titleOf: (x) => `${x.innovative}: ${x.saving}%`, subOf: (x) => `instead of ${x.conventional}`,
    fields: [
      { k: 'group', label: 'Group', type: 'select', options: ['Foundations', 'Walling', 'Roofing', 'Others'], required: true },
      { k: 'saving', label: 'Saving % (e.g. 25 or 25–30)', required: true },
      { k: 'innovative', label: 'Innovative technology', full: true, required: true },
      { k: 'conventional', label: 'Conventional option', full: true, required: true },
    ],
  },
}

/* ----- image field ----- */
function ImageField({ value, onChange }) {
  const ref = useRef(null)
  const [busy, setBusy] = useState(false)
  const [drag, setDrag] = useState(false)
  const toast = useToast()
  const pick = async (file) => {
    if (!file || !file.type.startsWith('image/')) return toast('Please choose an image file.', 'error')
    setBusy(true)
    try {
      const blob = file.type === 'image/gif' ? file : await compressImage(file)
      onChange(await uploadFile(blob, file.type === 'image/gif' ? file.name : 'photo.jpg'))
    } catch (e) { toast(e.message || 'Could not upload that image.', 'error') }
    setBusy(false)
  }
  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files[0]) }}
      className={cn('group relative overflow-hidden rounded-2xl border-2 border-dashed transition', drag ? 'border-brand-500 bg-brand-50' : 'border-ink/10 bg-sand-50')}>
      {value ? (
        <>
          <img src={value} alt="" className="aspect-[16/9] w-full object-cover" />
          {busy && <div className="absolute inset-0 grid place-items-center bg-white/70"><Loader2 className="h-7 w-7 animate-spin text-brand-600" /></div>}
          <div className="absolute inset-0 flex items-center justify-center gap-2 bg-ink/50 opacity-0 transition group-hover:opacity-100">
            <button type="button" onClick={() => ref.current.click()} className="btn-light py-2"><Upload className="h-4 w-4" />Replace</button>
            <button type="button" onClick={() => onChange('')} className="btn-danger py-2"><Trash2 className="h-4 w-4" /></button>
          </div>
        </>
      ) : (
        <button type="button" onClick={() => ref.current.click()} className="flex aspect-[16/7] w-full flex-col items-center justify-center gap-2 text-ink-mute">
          {busy ? <Loader2 className="h-7 w-7 animate-spin text-brand-600" /> : <ImagePlus className="h-8 w-8 text-brand-500" />}
          <span className="text-sm font-semibold text-ink">Click to upload or drag & drop</span>
          <span className="text-xs">JPG / PNG. Resized automatically.</span>
        </button>
      )}
      <input ref={ref} type="file" accept="image/*" hidden onChange={(e) => { pick(e.target.files[0]); e.target.value = '' }} />
    </div>
  )
}

function FileField({ value, onChange }) {
  const ref = useRef(null)
  const toast = useToast()
  const [busy, setBusy] = useState(false)
  const [name, setName] = useState('')
  const pick = async (file) => {
    if (!file) return
    if (file.size > 10 * 1024 * 1024) return toast('File is larger than 10 MB. Compress it, or paste a link instead.', 'error')
    setBusy(true)
    try { onChange(await uploadFile(file)); setName(file.name) } catch (e) { toast(e.message, 'error') }
    setBusy(false)
  }
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-dashed border-ink/10 bg-sand-50 p-4">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-brand-600 shadow-soft">{busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <FileText className="h-5 w-5" />}</span>
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-semibold">{busy ? 'Uploading…' : value ? 'Document attached' : 'No document attached'}</p>
        <p className="truncate text-xs text-ink-mute">{value ? name || value.split('/').pop() : 'PDF, Word or image · max 10 MB'}</p>
      </div>
      {value && <button type="button" onClick={() => openFile(value)} className="btn-outline py-2">Preview</button>}
      {value && <button type="button" onClick={() => onChange('')} className="grid h-9 w-9 place-items-center rounded-xl text-ink-mute hover:bg-red-50 hover:text-red-600" title="Remove"><Trash2 className="h-4 w-4" /></button>}
      <button type="button" onClick={() => ref.current.click()} className="btn-dark py-2"><Upload className="h-4 w-4" />{value ? 'Replace' : 'Upload'}</button>
      <input ref={ref} type="file" accept=".pdf,.doc,.docx,image/*" hidden onChange={(e) => { pick(e.target.files[0]); e.target.value = '' }} />
    </div>
  )
}

function Field({ f, value, onChange }) {
  if (f.type === 'image') return <ImageField value={value} onChange={onChange} />
  if (f.type === 'file') return <FileField value={value} onChange={onChange} />
  if (f.type === 'toggle') {
    return (
      <button type="button" onClick={() => onChange(!value)} className="flex w-full items-center justify-between rounded-2xl border border-ink/10 bg-white px-4 py-3">
        <span className="text-sm font-semibold text-ink">{f.label}</span>
        <span className={cn('relative h-6 w-11 rounded-full transition', value ? 'bg-brand-600' : 'bg-ink/15')}>
          <motion.span layout className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow', value ? 'right-0.5' : 'left-0.5')} />
        </span>
      </button>
    )
  }
  const common = { className: 'input', value: value ?? '', onChange: (e) => onChange(e.target.value) }
  if (f.type === 'select') return <select {...common}><option value="">Select…</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
  if (f.type === 'textarea') return <textarea {...common} rows={f.rows || 3} className="input resize-y" placeholder={f.hint} />
  return <input {...common} type={f.type || 'text'} />
}

/* ----- editor drawer ----- */
function Editor({ cfg, item, onClose, onSave }) {
  const [v, setV] = useState(item || {})
  const [err, setErr] = useState('')
  const [saving, setSaving] = useState(false)
  useEffect(() => { setV(item || {}); setErr('') }, [item])
  const submit = async (e) => {
    e.preventDefault()
    const miss = cfg.fields.find((f) => f.required && !String(v[f.k] ?? '').trim())
    if (miss) return setErr(`“${miss.label}” is required.`)
    setSaving(true)
    try { await onSave(v) } catch (ex) { setErr(ex.message) }
    setSaving(false)
  }
  return (
    <Modal open={!!item} onClose={onClose} side>
      {item && (
        <form onSubmit={submit} className="flex min-h-full flex-col">
          <div className="sticky top-0 z-[5] border-b border-ink/5 bg-white/90 px-6 py-5 pr-16 backdrop-blur">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-600">{item.id ? 'Edit' : 'New'} {cfg.singular}</p>
            <h2 className="truncate font-display text-xl font-bold">{item.id ? cfg.titleOf(item) : `Add ${cfg.singular}`}</h2>
          </div>
          <div className="grid flex-1 gap-4 p-6 sm:grid-cols-2">
            {cfg.fields.map((f) => (
              <div key={f.k} className={cn(f.full && 'sm:col-span-2', f.type === 'textarea' && !f.full && 'sm:col-span-1')}>
                {f.type !== 'toggle' && <label className="label">{f.label}{f.required && <span className="text-red-500"> *</span>}</label>}
                <Field f={f} value={v[f.k]} onChange={(x) => { setV((o) => ({ ...o, [f.k]: x })); setErr('') }} />
              </div>
            ))}
          </div>
          <div className="sticky bottom-0 flex items-center gap-3 border-t border-ink/5 bg-white px-6 py-4">
            {err && <p className="flex-1 text-sm font-medium text-red-600">{err}</p>}
            <button type="button" onClick={onClose} className="btn-outline ml-auto">Cancel</button>
            <button disabled={saving} className="btn-primary">{saving && <Loader2 className="h-4 w-4 animate-spin" />}{item.id ? 'Save changes' : `Add ${cfg.singular}`}</button>
          </div>
        </form>
      )}
    </Modal>
  )
}

export function Confirm({ open, title, text, onCancel, onConfirm, cta = 'Delete' }) {
  return (
    <Modal open={open} onClose={onCancel} className="max-w-md">
      <div className="p-7">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-red-50 text-red-600"><Trash2 className="h-5 w-5" /></div>
        <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
        <p className="mt-2 text-sm text-ink-mute">{text}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onCancel} className="btn-outline">Cancel</button>
          <button onClick={onConfirm} className="btn-danger">{cta}</button>
        </div>
      </div>
    </Modal>
  )
}

/* ----- page ----- */
export default function CrudPage({ col }) {
  const cfg = CONFIGS[col]
  const { db, upsert, remove, move, resetCollection } = useData()
  const toast = useToast()
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('All')
  const [editing, setEditing] = useState(null)
  const [del, setDel] = useState(null)
  const [reset, setReset] = useState(false)
  const bulkRef = useRef(null)
  const items = db[col]

  useEffect(() => { setQ(''); setFilter('All') }, [col])
  useEffect(() => {
    if (params.get('new')) { setEditing({}); setParams({}, { replace: true }) }
  }, [params, setParams])

  const list = useMemo(() => items.filter((x) =>
    (filter === 'All' || x[cfg.filterKey] === filter) &&
    (!q || cfg.search.some((k) => String(x[k] || '').toLowerCase().includes(q.toLowerCase())))), [items, filter, q, cfg])

  const Name = cfg.singular[0].toUpperCase() + cfg.singular.slice(1)
  const run = async (fn, ok) => {
    try { await fn(); if (ok) toast(ok) } catch (e) { toast(e.message, 'error') }
  }

  const save = async (v) => {
    const isNew = !v.id
    await upsert(col, v) // errors are shown inside the editor
    setEditing(null)
    toast(`${Name} ${isNew ? 'added' : 'updated'}.`)
  }

  const doMove = (c, id, d) => run(() => move(c, id, d))
  const [bulkBusy, setBulkBusy] = useState(0)
  const bulk = async (files) => {
    const arr = [...files].filter((f) => f.type.startsWith('image/'))
    let done = 0
    for (const f of arr) {
      setBulkBusy(arr.length - done)
      try {
        const image = await uploadFile(await compressImage(f), 'photo.jpg')
        await upsert(col, { image, caption: f.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '), category: filter !== 'All' ? filter : 'Products' })
        done++
      } catch (e) { toast(`${f.name}: ${e.message}`, 'error') }
    }
    setBulkBusy(0)
    if (done) toast(`${done} photo${done > 1 ? 's' : ''} uploaded. Edit them to add captions.`)
  }

  const reorderable = filter === 'All' && !q

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold">{cfg.title}</h2>
          <p className="text-sm text-ink-mute">{items.length} {cfg.singular}{items.length !== 1 && 's'} · changes go live immediately</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setReset(true)} className="btn-outline" title="Restore default content"><RotateCcw className="h-4 w-4" /><span className="hidden sm:inline">Restore defaults</span></button>
          {cfg.bulk && <>
            <button disabled={!!bulkBusy} onClick={() => bulkRef.current.click()} className="btn-outline">{bulkBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}{bulkBusy ? `Uploading ${bulkBusy}…` : "Bulk upload"}</button>
            <input ref={bulkRef} type="file" accept="image/*" multiple hidden onChange={(e) => { bulk(e.target.files); e.target.value = '' }} />
          </>}
          <button onClick={() => setEditing({ [cfg.filterKey]: filter !== 'All' ? filter : '' })} className="btn-primary"><Plus className="h-4 w-4" />Add {cfg.singular}</button>
        </div>
      </div>

      <div className="card flex flex-col gap-3 p-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute" />
          <input className="input border-transparent bg-sand-50 pl-11" placeholder={`Search ${cfg.title.toLowerCase()}…`} value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input w-full border-transparent bg-sand-50 sm:w-56" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>{cfg.filters.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>

      {!list.length ? (
        <Empty icon={Search} title={items.length ? 'No matches' : `No ${cfg.title.toLowerCase()} yet`} text={items.length ? 'Try another search or filter.' : `Add your first ${cfg.singular} to get started.`}>
          {!items.length && <button onClick={() => setEditing({})} className="btn-primary"><Plus className="h-4 w-4" />Add {cfg.singular}</button>}
        </Empty>
      ) : cfg.layout === 'grid' ? (
        <motion.div layout className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((x, i) => (
              <motion.div layout key={x.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                className="group overflow-hidden rounded-3xl bg-white shadow-soft transition hover:shadow-lift">
                <div className={cn('relative aspect-[4/3]', cfg.portrait ? 'bg-gradient-to-br from-brand-700 to-brand-950' : 'bg-sand-100')}>
                  {x[cfg.imageKey || 'image']
                    ? <img src={x[cfg.imageKey || 'image']} alt="" loading="lazy" className="h-full w-full object-cover" />
                    : cfg.portrait
                      ? <div className="grid h-full place-items-center font-display text-4xl font-bold text-white/90">{initials(x.name) || <UserRound className="h-10 w-10" />}</div>
                      : <div className="grid h-full place-items-center text-ink-mute"><ImagePlus /></div>}
                  <span className="chip absolute left-3 top-3 bg-white/95 text-ink shadow-soft">{cfg.badge(x)}</span>
                  {cfg.star && x[cfg.star] && <span className="chip absolute right-3 top-3 bg-amber-400 text-white shadow-soft"><Star className="h-3 w-3 fill-current" /></span>}
                </div>
                <div className="p-4">
                  <p className="line-clamp-1 font-semibold">{cfg.titleOf(x)}</p>
                  {cfg.subOf && <p className="mt-0.5 line-clamp-2 text-sm text-ink-mute">{cfg.subOf(x)}</p>}
                  <Actions x={x} i={i} n={list.length} reorderable={reorderable} col={col} move={doMove} onEdit={setEditing} onDel={setDel} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div layout className="card divide-y divide-ink/5 overflow-hidden">
          <AnimatePresence mode="popLayout">
            {list.map((x, i) => (
              <motion.div layout key={x.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex flex-col gap-3 p-4 transition hover:bg-sand-50 sm:flex-row sm:items-center sm:px-6">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="chip bg-brand-50 text-brand-700">{cfg.badge(x)}</span>
                    {cfg.star && x[cfg.star] && <span className="chip bg-amber-100 text-amber-700"><Star className="h-3 w-3 fill-current" />{cfg.starLabel || 'Pinned'}</span>}
                  </div>
                  <p className="mt-1.5 font-semibold">{cfg.titleOf(x)}</p>
                  {cfg.subOf && <p className="line-clamp-1 text-sm text-ink-mute">{cfg.subOf(x)}</p>}
                </div>
                <Actions x={x} i={i} n={list.length} reorderable={reorderable} col={col} move={doMove} onEdit={setEditing} onDel={setDel} inline />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <Editor cfg={cfg} item={editing} onClose={() => setEditing(null)} onSave={save} />
      <Confirm open={!!del} title={`Delete this ${cfg.singular}?`} text={del ? `“${cfg.titleOf(del)}” will be removed from the website. This can’t be undone.` : ''}
        onCancel={() => setDel(null)} onConfirm={() => { const d = del; setDel(null); run(() => remove(col, d.id), `${Name} deleted.`) }} />
      <Confirm open={reset} title={`Restore default ${cfg.title.toLowerCase()}?`} text="This replaces everything in this section with the original catalogue content. Your changes here will be lost." cta="Restore"
        onCancel={() => setReset(false)} onConfirm={() => { setReset(false); run(() => resetCollection(col), `${cfg.title} restored.`) }} />
    </div>
  )
}

function Actions({ x, i, n, reorderable, col, move, onEdit, onDel, inline }) {
  return (
    <div className={cn('flex items-center gap-1', !inline && 'mt-3 border-t border-ink/5 pt-3')}>
      {reorderable && (
        <>
          <button disabled={i === 0} onClick={() => move(col, x.id, -1)} className="grid h-9 w-9 place-items-center rounded-xl text-ink-mute transition hover:bg-sand-100 hover:text-ink disabled:opacity-30" title="Move up"><ArrowUp className="h-4 w-4" /></button>
          <button disabled={i === n - 1} onClick={() => move(col, x.id, 1)} className="grid h-9 w-9 place-items-center rounded-xl text-ink-mute transition hover:bg-sand-100 hover:text-ink disabled:opacity-30" title="Move down"><ArrowDown className="h-4 w-4" /></button>
        </>
      )}
      <button onClick={() => onEdit(x)} className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"><Pencil className="h-4 w-4" />Edit</button>
      <button onClick={() => onDel(x)} className="grid h-9 w-9 place-items-center rounded-xl text-ink-mute transition hover:bg-red-50 hover:text-red-600" title="Delete"><Trash2 className="h-4 w-4" /></button>
    </div>
  )
}
