import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, animate, motion, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { cn } from '../lib/utils'

/** Recreated BCS mark: green roof over the BCS monogram. */
export function Logo({ className = 'h-11 w-14', light = false }) {
  const uidBase = useId().replace(/:/g, '')
  const roof = `roof${uidBase}`
  const let_ = `let${uidBase}`
  return (
    <svg viewBox="0 0 120 92" className={className} role="img" aria-label="BCS logo">
      <defs>
        <linearGradient id={roof} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#7cc35f" />
          <stop offset="1" stopColor="#4f8f3a" />
        </linearGradient>
        <linearGradient id={let_} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={light ? '#ffffff' : '#2a332e'} />
          <stop offset="1" stopColor={light ? '#dfe9dc' : '#0b0f0d'} />
        </linearGradient>
      </defs>
      <rect x="86" y="8" width="9" height="20" rx="1" fill={`url(#${roof})`} />
      <path d="M2 44 60 4l58 40-6 7L60 15 8 51z" fill={`url(#${roof})`} />
      <text x="60" y="84" textAnchor="middle" fontFamily="Sora, 'Arial Black', sans-serif" fontWeight="800"
        fontSize="40" letterSpacing="-1" fill={`url(#${let_})`}>BCS</text>
    </svg>
  )
}

export function Reveal({ children, delay = 0, y = 24, className, as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  )
}

export function Counter({ to, suffix = '', prefix = '', decimals = 0, className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: setV })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref} className={className}>
      {prefix}{v.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}
    </span>
  )
}

export function SectionHeading({ eyebrow, title, text, center, light, className }) {
  return (
    <Reveal className={cn('mb-10 max-w-2xl sm:mb-14', center && 'mx-auto text-center', className)}>
      {eyebrow && <span className={cn('eyebrow', light && 'text-brand-300', center && 'justify-center')}>{eyebrow}</span>}
      <h2 className={cn('h-section mt-3 text-balance', light && 'text-white')}>{title}</h2>
      {text && <p className={cn('lead-text mt-4', light && 'text-white/70')}>{text}</p>}
    </Reveal>
  )
}

export function PageHero({ eyebrow, title, text, image, children }) {
  return (
    <section className="relative overflow-hidden bg-brand-950 pb-20 pt-32 text-white sm:pb-24 sm:pt-40">
      {image && (
        <motion.img
          src={image}
          alt=""
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950/70 via-brand-950/80 to-brand-950" />
      <div className="bg-grid-light absolute inset-0" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl" />
      <div className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-plum-500/20 blur-3xl" />
      <div className="container-x relative">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <span className="eyebrow text-brand-300">{eyebrow}</span>
          <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
          {text && <p className="mt-5 max-w-2xl text-lg text-white/70">{text}</p>}
          {children}
        </motion.div>
      </div>
    </section>
  )
}

export function Chips({ options, value, onChange, className }) {
  return (
    <div className={cn('scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0', className)}>
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={cn(
            'relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
            value === o ? 'text-white' : 'bg-white text-ink-soft ring-1 ring-ink/10 hover:text-ink hover:ring-brand-300',
          )}
        >
          {value === o && (
            <motion.span layoutId={`chip-${options.join('')}`} className="absolute inset-0 rounded-full bg-brand-600 shadow-glow" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />
          )}
          <span className="relative">{o}</span>
        </button>
      ))}
    </div>
  )
}

export function Modal({ open, onClose, children, className, side = false }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [open, onClose])
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className={cn('fixed inset-0 z-[80] flex', side ? 'justify-end' : 'items-end justify-center sm:items-center sm:p-6')}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={side ? { x: '100%' } : { y: 60, opacity: 0, scale: 0.97 }}
            animate={side ? { x: 0 } : { y: 0, opacity: 1, scale: 1 }}
            exit={side ? { x: '100%' } : { y: 40, opacity: 0, scale: 0.97 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className={cn(
              'relative w-full overflow-y-auto bg-white shadow-lift',
              side ? 'h-full max-w-xl' : 'max-h-[92vh] max-w-3xl rounded-t-3xl sm:rounded-3xl',
              className,
            )}
          >
            <button onClick={onClose} aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink shadow-soft backdrop-blur transition hover:rotate-90 hover:bg-white">
              <X className="h-5 w-5" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export function Lightbox({ items, index, onClose, onIndex }) {
  const open = index !== null && index !== undefined
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, index, items.length, onClose, onIndex])
  const it = open ? items[index] : null
  return createPortal(
    <AnimatePresence>
      {open && it && (
        <motion.div className="fixed inset-0 z-[90] flex flex-col bg-black/95 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="flex items-center justify-between p-4 text-white/80">
            <span className="text-sm">{index + 1} / {items.length}</span>
            <button onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close"><X /></button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4" onClick={onClose}>
            <AnimatePresence mode="wait">
              <motion.img key={it.image} src={it.image} alt={it.caption}
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="max-h-[75vh] max-w-full rounded-2xl object-contain shadow-2xl" onClick={(e) => e.stopPropagation()} />
            </AnimatePresence>
            {items.length > 1 && (
              <>
                <button onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + items.length) % items.length) }}
                  className="absolute left-2 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6" aria-label="Previous"><ChevronLeft /></button>
                <button onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % items.length) }}
                  className="absolute right-2 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6" aria-label="Next"><ChevronRight /></button>
              </>
            )}
          </div>
          <p className="p-6 text-center text-sm text-white/80">{it.caption}</p>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export function Empty({ icon: Icon, title, text, children }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-ink/10 bg-sand-50 px-6 py-16 text-center">
      {Icon && <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-white text-brand-600 shadow-soft"><Icon className="h-6 w-6" /></div>}
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-sm text-ink-mute">{text}</p>}
      {children && <div className="mt-5">{children}</div>}
    </div>
  )
}
