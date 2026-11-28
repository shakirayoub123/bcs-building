import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, CalendarX, MapPin } from 'lucide-react'
import { useData } from '../store/store'
import { Empty, PageHero, Reveal } from '../components/ui'
import { fmtDate } from '../lib/utils'

export default function Events() {
  const { db } = useData()
  return (
    <>
      <PageHero eyebrow="Events" title="Training, seminars & exhibitions" image="/images/image9.jpg"
        text="Hands-on programmes that move technology from Lab to Land for masons, carpenters, engineers and students." />
      <section className="py-16 sm:py-24">
        <div className="container-x">
          {db.events.length ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {db.events.map((e, i) => (
                <Reveal key={e.id} delay={(i % 3) * 0.08}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/5 bg-white shadow-soft transition duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="relative aspect-[16/10] overflow-hidden bg-sand-100">
                    <img src={e.image} alt={e.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    <span className="chip absolute left-4 top-4 bg-white/95 text-brand-700 shadow-soft">{e.type}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold">{e.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-mute">{e.description}</p>
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-ink/5 pt-4 text-xs font-medium text-ink-soft">
                      <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-brand-500" />{e.date ? fmtDate(e.date) : 'Held regularly'}</span>
                      {e.location && <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand-500" />{e.location}</span>}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : <Empty icon={CalendarX} title="No events listed" text="Check back soon for upcoming programmes." />}

          <Reveal className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-sand-50 p-8 sm:flex-row sm:items-center sm:p-12">
            <div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">Want to join or host a programme?</h2>
              <p className="mt-2 text-ink-mute">Ask us about the upcoming schedule for masons, engineers and students.</p>
            </div>
            <Link to="/contact?interest=Training%20programme" className="btn-primary px-6 py-3.5">Contact us <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
