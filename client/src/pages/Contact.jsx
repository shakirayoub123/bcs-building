import { Link, useSearchParams } from 'react-router-dom'
import { Clock, Globe, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { useData } from '../store/store'
import { PageHero, Reveal } from '../components/ui'
import { EnquiryForm } from '../components/site'

export default function Contact() {
  const { db } = useData()
  const s = db.settings
  const [params] = useSearchParams()
  const pre = params.get('interest') || ''
  const interest = pre
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(s.mapQuery)}&z=15&output=embed`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.mapQuery)}`

  const cards = [
    { icon: MapPin, label: 'Visit', value: s.address, href: mapLink },
    { icon: Phone, label: 'Call', value: s.phone, href: `tel:${s.phone}` },
    { icon: Mail, label: 'Email', value: s.email, href: `mailto:${s.email}` },
    { icon: Clock, label: 'Hours', value: s.hours },
  ]

  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s plan your build" image="/images/image55.jpg"
        text="Tell us what you’re building and we’ll suggest the right materials and technology." />
      <section className="relative -mt-12 pb-20 sm:pb-28">
        <div className="container-x">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c, i) => {
              const Tag = c.href ? 'a' : 'div'
              return (
                <Reveal key={c.label} delay={i * 0.06}>
                  <Tag href={c.href} target={c.icon === MapPin ? '_blank' : undefined} rel="noreferrer"
                    className="group flex h-full items-start gap-4 rounded-3xl bg-white p-6 shadow-lift transition hover:-translate-y-1">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white"><c.icon className="h-5 w-5" /></span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-ink-mute">{c.label}</p>
                      <p className="mt-1 break-words text-sm font-semibold text-ink">{c.value}</p>
                    </div>
                  </Tag>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-5">
            <Reveal className="card p-6 sm:p-10 lg:col-span-3">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">Send us an enquiry</h2>
              <p className="mb-8 mt-2 text-ink-mute">Our team can guide you on products, rates, training and site demonstrations.{pre && <> You asked about <b className="text-ink">{pre}</b>.</>}</p>
              <EnquiryForm key={pre} source={pre ? `Contact page: ${pre}` : 'Contact page'} defaultInterest={interest} />
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col overflow-hidden rounded-3xl bg-brand-950 text-white lg:col-span-2">
              <div className="relative min-h-[280px] flex-1">
                <iframe title="Map" src={mapSrc} loading="lazy" className="absolute inset-0 h-full w-full grayscale-[30%]" referrerPolicy="no-referrer-when-downgrade" />
              </div>
              <div className="space-y-4 p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold">Visit or call the Centre</h3>
                <p className="text-sm text-white/70">{s.address}</p>
                <div className="flex flex-wrap gap-3">
                  <a href={mapLink} target="_blank" rel="noreferrer" className="btn-primary"><Navigation className="h-4 w-4" />Directions</a>
                  {s.website && <a href={`https://${s.website.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="btn-ghost"><Globe className="h-4 w-4" />Website</a>}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-16">
            <span className="eyebrow">Regional centres</span>
            <h2 className="h-section mt-3 !text-3xl">Our directorates</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {[['Kashmir Division', 'Building Centre Srinagar', 'Srinagar Wing', s.srinagarAddress, s.srinagarEmail],
                ['Jammu Division', 'Building Centre Jammu', 'Jammu Wing', s.jammuAddress, s.jammuEmail]].map(([div, name, wing, addr, email], i) => {
                const d = db.leadership.find((l) => l.group === 'Director' && l.wing === wing)
                return (
                  <Reveal key={wing} delay={i * 0.08} className="relative overflow-hidden rounded-3xl bg-brand-950 p-7 text-white">
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/20 blur-2xl" />
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-400">{div}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold">{name}</h3>
                    {d && <p className="mt-1 text-sm text-white/70">Director: <b className="text-white">{d.name}</b></p>}
                    <ul className="mt-5 space-y-3 text-sm text-white/80">
                      {addr && <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />{addr}</li>}
                      {email && <li><a href={`mailto:${email}`} className="flex gap-2.5 break-all hover:text-white"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />{email}</a></li>}
                    </ul>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-brand-950 px-4 pt-24 text-center text-white">
      <div>
        <p className="font-display text-8xl font-extrabold text-brand-400">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold">This page is still under construction</h1>
        <p className="mt-2 text-white/60">The page you’re looking for doesn’t exist.</p>
        <Link to="/" className="btn-primary mt-8">Back to home</Link>
      </div>
    </section>
  )
}
