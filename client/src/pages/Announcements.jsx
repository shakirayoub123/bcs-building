import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FileSearch, Megaphone, Pin, Search } from 'lucide-react'
import { useData } from '../store/store'
import { Chips, Empty, PageHero, SectionHeading } from '../components/ui'
import { NoticeList } from '../components/site'
import { ANNOUNCEMENT_TAGS, NOTICE_WINGS } from '../data/defaults'
import { fmtDate } from '../lib/utils'

const TAG = { Research: 'bg-brand-50 text-brand-700', Technology: 'bg-sky-50 text-sky-700', Products: 'bg-amber-50 text-amber-700', Training: 'bg-plum-50 text-plum-700', Notice: 'bg-red-50 text-red-700' }

export default function Announcements() {
  const { db } = useData()
  const [wing, setWing] = useState('All')
  const [q, setQ] = useState('')
  const [tag, setTag] = useState('All')

  const notices = useMemo(() => [...db.notices]
    .filter((n) => (wing === 'All' || n.wing === wing) && (!q || `${n.title} ${n.type}`.toLowerCase().includes(q.toLowerCase())))
    .sort((a, b) => String(b.date).localeCompare(String(a.date))), [db.notices, wing, q])

  const news = useMemo(() => [...db.announcements]
    .filter((a) => tag === 'All' || a.tag === tag)
    .sort((a, b) => (b.pinned - a.pinned) || String(b.date).localeCompare(String(a.date))), [db.announcements, tag])

  return (
    <>
      <PageHero eyebrow="Announcements" title="Notices, tenders & updates" image="/images/image6.jpg"
        text="Tenders, circulars and programme notices from the Srinagar and Jammu wings, plus research and product news from the Centre." />

      <section className="py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading className="!mb-8" eyebrow="Public information" title="Notices, tenders & circulars" />
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <Chips options={['All', ...NOTICE_WINGS]} value={wing} onChange={setWing} />
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute" />
              <input className="input pl-11" placeholder="Search notices…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search notices" />
            </div>
          </div>
          {notices.length ? <NoticeList items={notices} /> : <Empty icon={FileSearch} title="No notices found" text="Try another wing or search term." />}
        </div>
      </section>

      <section className="bg-sand-50 py-16 sm:py-24">
        <div className="container-x max-w-4xl">
          <SectionHeading className="!mb-8" eyebrow="News" title="Research & programme updates" />
          <Chips className="mb-8" options={['All', ...ANNOUNCEMENT_TAGS]} value={tag} onChange={setTag} />
          {news.length ? (
            <motion.div layout className="space-y-4">
              <AnimatePresence mode="popLayout">
                {news.map((a, i) => (
                  <motion.article layout key={a.id}
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: i * 0.04 }}
                    className={`relative flex flex-col gap-5 rounded-3xl border bg-white p-6 shadow-soft transition hover:shadow-lift sm:flex-row sm:p-7 ${a.pinned ? 'border-brand-200 ring-1 ring-brand-100' : 'border-ink/5'}`}>
                    <div className="flex shrink-0 items-center gap-3 sm:w-20 sm:flex-col sm:items-center sm:justify-center sm:rounded-2xl sm:bg-sand-50 sm:p-3 sm:text-center">
                      <span className="font-display text-2xl font-bold text-brand-700">{fmtDate(a.date, { day: '2-digit' })}</span>
                      <span className="text-xs font-semibold uppercase text-ink-mute">{fmtDate(a.date, { month: 'short', year: 'numeric' })}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`chip ${TAG[a.tag] || 'bg-sand-100 text-ink-soft'}`}>{a.tag}</span>
                        {a.pinned && <span className="chip bg-ink text-white"><Pin className="h-3 w-3" />Pinned</span>}
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-ink">{a.title}</h3>
                      <p className="mt-2 whitespace-pre-line leading-relaxed text-ink-mute">{a.body}</p>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : <Empty icon={Megaphone} title="Nothing here yet" text="There are no updates in this category." />}
        </div>
      </section>
    </>
  )
}
