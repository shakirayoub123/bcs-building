import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ImageOff, ZoomIn } from 'lucide-react'
import { useData } from '../store/store'
import { Chips, Empty, Lightbox, PageHero } from '../components/ui'
import { GALLERY_CATEGORIES } from '../data/defaults'

export default function Gallery() {
  const { db } = useData()
  const [cat, setCat] = useState('All')
  const [idx, setIdx] = useState(null)
  const list = useMemo(() => db.gallery.filter((g) => cat === 'All' || g.category === cat), [db.gallery, cat])

  return (
    <>
      <PageHero eyebrow="Gallery" title="Products, projects & programmes" image="/images/image56.jpg"
        text="Materials from our production yard, buildings made with them and our training programmes in action." />
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <Chips className="mb-10" options={['All', ...GALLERY_CATEGORIES]} value={cat} onChange={setCat} />
          {list.length ? (
            <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              <AnimatePresence mode="popLayout">
                {list.map((g, i) => (
                  <motion.figure layout key={g.id}
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.45, delay: Math.min(i, 9) * 0.03 }}
                    onClick={() => setIdx(i)}
                    className="group relative mb-4 cursor-zoom-in break-inside-avoid overflow-hidden rounded-3xl bg-sand-100">
                    <img src={g.image} alt={g.caption} loading="lazy" className="w-full transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                    <span className="absolute right-4 top-4 grid h-10 w-10 scale-75 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100"><ZoomIn className="h-4 w-4" /></span>
                    <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-300">{g.category}</span>
                      <p className="text-sm font-semibold text-white">{g.caption}</p>
                    </figcaption>
                  </motion.figure>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : <Empty icon={ImageOff} title="No photos yet" text="Photos added from the admin panel will appear here." />}
        </div>
      </section>
      <Lightbox items={list} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} />
    </>
  )
}
