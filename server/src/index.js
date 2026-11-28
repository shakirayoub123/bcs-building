import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'
import express from 'express'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import rateLimit from 'express-rate-limit'
import multer from 'multer'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import * as D from './seed.js'
import { HttpError, SCHEMAS, clean, cleanSettings } from './schema.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = Number(process.env.PORT) || 5000
const PROD = process.env.NODE_ENV === 'production'
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(__dirname, '..', 'data'))
const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR || path.join(__dirname, '..', 'uploads'))
const DIST_DIR = path.resolve(process.env.CLIENT_DIST || path.join(__dirname, '..', '..', 'client', 'dist'))
const DB_FILE = path.join(DATA_DIR, 'db.json')
fs.mkdirSync(DATA_DIR, { recursive: true })
fs.mkdirSync(UPLOAD_DIR, { recursive: true })

/* ------------------------------------------------------------------ secret */
function loadSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET
  const f = path.join(DATA_DIR, '.jwt-secret')
  if (fs.existsSync(f)) return fs.readFileSync(f, 'utf8').trim()
  const s = crypto.randomBytes(48).toString('hex')
  fs.writeFileSync(f, s, { mode: 0o600 })
  return s
}
const SECRET = loadSecret()

/* -------------------------------------------------------------- database */
// A small JSON-file database: everything lives in memory and is written atomically on change.
// It suits a site of this size. The routes only touch `data` + `persist()`, so swapping in
// MongoDB/Postgres later means changing this section only.
const CONTENT = ['products', 'gallery', 'events', 'announcements', 'savings', 'notices', 'leadership']
const SEEDS = {
  products: D.defaultProducts, gallery: D.defaultGallery, events: D.defaultEvents, announcements: D.defaultAnnouncements,
  savings: D.defaultSavings, notices: D.defaultNotices, leadership: D.defaultLeadership,
}
const SETTINGS_KEYS = Object.keys(D.defaultSettings).filter((k) => !/^admin/i.test(k))
const seedSettings = () => Object.fromEntries(SETTINGS_KEYS.map((k) => [k, D.defaultSettings[k]]))
const now = () => new Date().toISOString()
const newId = () => crypto.randomBytes(8).toString('hex')
const copy = (x) => JSON.parse(JSON.stringify(x))

const DEFAULT_ADMIN_EMAIL = 'admin@bcs.local'
const DEFAULT_ADMIN_PASSWORD = 'Bcs@2026'
const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/

function seedUser() {
  const email = (process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL).toLowerCase()
  const password = process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD
  if (!process.env.ADMIN_PASSWORD) console.warn(`⚠  Admin created with the default login (${email} / ${DEFAULT_ADMIN_PASSWORD}). Change it in Admin → Settings.`)
  return { id: newId(), email, passwordHash: bcrypt.hashSync(password, 12), tokenVersion: 0, createdAt: now() }
}

let data
if (fs.existsSync(DB_FILE)) {
  data = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'))
} else {
  data = { settings: seedSettings(), enquiries: [], users: [seedUser()] }
  for (const c of CONTENT) data[c] = copy(SEEDS[c])
  console.log('✓ Created new database with catalogue content at', DB_FILE)
}
// upgrade older files with any new collections/settings
for (const c of CONTENT) if (!Array.isArray(data[c])) data[c] = copy(SEEDS[c])
data.settings = { ...seedSettings(), ...cleanSettings(SETTINGS_KEYS, data.settings) }
data.enquiries ||= []
// Accounts from the earlier username-based version (development only) are replaced by the default email login.
data.users = (data.users || []).filter((u) => u.email)
if (!data.users.length) data.users = [seedUser()]
persist()

function persist() {
  const tmp = DB_FILE + '.tmp'
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2))
  fs.renameSync(tmp, DB_FILE)
}

/* ---------------------------------------------------------------- app */
const app = express()
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY) || 1)
app.disable('x-powered-by')
const ALLOWED_ORIGINS = (process.env.CORS_ORIGIN || '').split(',').map((s) => s.trim().replace(/\/+$/, '')).filter(Boolean)

app.use(helmet({
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: ALLOWED_ORIGINS.length ? { policy: 'cross-origin' } : { policy: 'same-origin' },
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
      frameSrc: ['https://maps.google.com', 'https://www.google.com'],
      connectSrc: ["'self'", ...ALLOWED_ORIGINS],
      objectSrc: ["'none'"],
    },
  },
}))

if (ALLOWED_ORIGINS.length) {
  app.use((req, res, next) => {
    const origin = req.get('origin')
    if (origin && ALLOWED_ORIGINS.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin)
      res.setHeader('Vary', 'Origin')
      res.setHeader('Access-Control-Allow-Credentials', 'true')
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-BCS')
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
      if (req.method === 'OPTIONS') return res.sendStatus(204)
    }
    next()
  })
}
const jsonSmall = express.json({ limit: '1mb' })
const jsonLarge = express.json({ limit: '20mb' })
app.use((req, res, next) => (req.path === '/api/restore' ? jsonLarge : jsonSmall)(req, res, next))
app.use(cookieParser())

// CSRF guard: every state-changing API call must carry a custom header.
// Browsers can't send custom headers cross-site without a CORS preflight, which this server never approves.
app.use('/api', (req, res, next) => {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method) || req.get('X-BCS') === '1') return next()
  res.status(403).json({ error: 'Request blocked.' })
})

/* --------------------------------------------------------------- auth */
const COOKIE = 'bcs_session'
const SESSION_HOURS = 8
const cookieOpts = {
  httpOnly: true,
  sameSite: ALLOWED_ORIGINS.length && PROD && process.env.COOKIE_SECURE !== 'false' ? 'none' : 'lax',
  secure: PROD && process.env.COOKIE_SECURE !== 'false',
  maxAge: SESSION_HOURS * 3600 * 1000,
  path: '/',
}
const issue = (res, user) => res.cookie(COOKIE, jwt.sign({ sub: user.id, v: user.tokenVersion }, SECRET, { expiresIn: `${SESSION_HOURS}h` }), cookieOpts)
const publicUser = (u) => ({ email: u.email })
const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)

function requireAuth(req, res, next) {
  try {
    const p = jwt.verify(req.cookies[COOKIE] || '', SECRET)
    const user = data.users.find((u) => u.id === p.sub)
    if (!user || user.tokenVersion !== p.v) throw new Error('stale')
    req.user = user
    next()
  } catch {
    res.status(401).json({ error: 'Your session has expired. Please sign in again.' })
  }
}

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-7', legacyHeaders: false, skipSuccessfulRequests: true,
  message: { error: 'Too many login attempts. Please wait 15 minutes and try again.' } })

const DUMMY_HASH = bcrypt.hashSync('dummy-password-for-timing', 12)
app.post('/api/auth/login', loginLimiter, ah(async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase()
  const password = String(req.body?.password || '')
  const user = data.users.find((u) => u.email === email)
  const ok = await bcrypt.compare(password, user ? user.passwordHash : DUMMY_HASH)
  if (!user || !ok) return res.status(401).json({ error: 'Incorrect email or password.' })
  issue(res, user)
  res.json({ user: publicUser(user) })
}))

app.post('/api/auth/logout', (req, res) => {
  res.clearCookie(COOKIE, { ...cookieOpts, maxAge: undefined })
  res.json({ ok: true })
})

// Session check: answers { user: null } for visitors instead of a 401, so public pages don't log console errors.
app.get('/api/auth/me', (req, res) => {
  try {
    const p = jwt.verify(req.cookies[COOKIE] || '', SECRET)
    const user = data.users.find((u) => u.id === p.sub && u.tokenVersion === p.v)
    res.json({ user: user ? publicUser(user) : null })
  } catch {
    res.json({ user: null })
  }
})

app.put('/api/auth/credentials', requireAuth, ah(async (req, res) => {
  const { currentPassword = '', email = '', newPassword = '' } = req.body || {}
  if (!(await bcrypt.compare(String(currentPassword), req.user.passwordHash))) throw new HttpError(400, 'Current password is incorrect.')
  const e = String(email).trim().toLowerCase()
  if (!EMAIL_RE.test(e) || e.length > 200) throw new HttpError(400, 'Please enter a valid email address.')
  if (data.users.some((u) => u.email === e && u.id !== req.user.id)) throw new HttpError(400, 'That email is already in use.')
  if (newPassword && String(newPassword).length < 8) throw new HttpError(400, 'New password must be at least 8 characters.')
  req.user.email = e
  if (newPassword) req.user.passwordHash = await bcrypt.hash(String(newPassword), 12)
  req.user.tokenVersion += 1 // signs out every other session
  persist()
  issue(res, req.user)
  res.json({ user: publicUser(req.user) })
}))

/* ------------------------------------------------------- public content */
app.get('/api/content', (req, res) => {
  res.set('Cache-Control', 'no-store')
  res.json({ settings: data.settings, ...Object.fromEntries(CONTENT.map((c) => [c, data[c]])) })
})

const enquiryLimiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 5, standardHeaders: 'draft-7', legacyHeaders: false,
  message: { error: 'Too many enquiries from this device. Please call us instead, or try again later.' } })

app.post('/api/enquiries', enquiryLimiter, (req, res) => {
  if (req.body?.website) return res.status(201).json({ ok: true }) // honeypot field: silently drop bots
  const e = { id: newId(), ...clean('enquiries', req.body), status: 'new', createdAt: now() }
  data.enquiries.unshift(e)
  data.enquiries = data.enquiries.slice(0, 5000)
  persist()
  res.status(201).json({ ok: true })
})

/* ------------------------------------------------------------- admin */
app.get('/api/enquiries', requireAuth, (req, res) => res.json(data.enquiries))

app.put('/api/enquiries/:id', requireAuth, (req, res) => {
  const e = data.enquiries.find((x) => x.id === req.params.id)
  if (!e) throw new HttpError(404, 'Enquiry not found.')
  const status = String(req.body?.status || '')
  if (!['new', 'contacted', 'closed'].includes(status)) throw new HttpError(400, 'Invalid status.')
  Object.assign(e, { status, updatedAt: now() })
  persist()
  res.json(e)
})

app.delete('/api/enquiries/:id', requireAuth, (req, res) => {
  data.enquiries = data.enquiries.filter((x) => x.id !== req.params.id)
  persist()
  res.json({ ok: true })
})

app.put('/api/settings', requireAuth, (req, res) => {
  data.settings = { ...data.settings, ...cleanSettings(SETTINGS_KEYS, req.body) }
  persist()
  res.json(data.settings)
})

const col = (req) => {
  if (!CONTENT.includes(req.params.col)) throw new HttpError(404, 'Unknown collection.')
  return req.params.col
}

app.post('/api/c/:col', requireAuth, (req, res) => {
  const c = col(req)
  const item = { id: newId(), ...clean(c, req.body), createdAt: now(), updatedAt: now() }
  data[c].unshift(item)
  persist()
  res.status(201).json(item)
})

app.put('/api/c/:col/:id', requireAuth, (req, res) => {
  const c = col(req)
  const i = data[c].findIndex((x) => x.id === req.params.id)
  if (i < 0) throw new HttpError(404, 'Item not found.')
  data[c][i] = { ...data[c][i], ...clean(c, req.body), updatedAt: now() }
  persist()
  res.json(data[c][i])
})

app.delete('/api/c/:col/:id', requireAuth, (req, res) => {
  const c = col(req)
  data[c] = data[c].filter((x) => x.id !== req.params.id)
  persist()
  res.json({ ok: true })
})

app.post('/api/c/:col/:id/move', requireAuth, (req, res) => {
  const c = col(req)
  const list = data[c]
  const i = list.findIndex((x) => x.id === req.params.id)
  const j = i + (req.body?.dir === 1 ? 1 : -1)
  if (i >= 0 && j >= 0 && j < list.length) { [list[i], list[j]] = [list[j], list[i]]; persist() }
  res.json(list)
})

app.post('/api/c/:col/reset', requireAuth, (req, res) => {
  const c = col(req)
  data[c] = copy(SEEDS[c])
  persist()
  res.json(data[c])
})

/* ------------------------------------------------------------ uploads */
const MIME_EXT = {
  'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif',
  'application/pdf': '.pdf', 'application/msword': '.doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
}
const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOAD_DIR,
    filename: (req, file, cb) => cb(null, `${Date.now().toString(36)}-${crypto.randomBytes(8).toString('hex')}${MIME_EXT[file.mimetype]}`),
  }),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => (MIME_EXT[file.mimetype] ? cb(null, true) : cb(new HttpError(400, 'Only JPG, PNG, WebP, GIF, PDF or Word files are allowed.'))),
})

app.post('/api/upload', requireAuth, upload.single('file'), (req, res) => {
  if (!req.file) throw new HttpError(400, 'No file received.')
  res.status(201).json({ url: `/uploads/${req.file.filename}`, size: req.file.size, name: req.file.originalname })
})

app.use('/uploads', express.static(UPLOAD_DIR, {
  maxAge: '30d',
  immutable: true,
  setHeaders: (res) => res.set('X-Content-Type-Options', 'nosniff'),
}))

// Remove uploaded files nothing points to any more (1-hour grace so in-progress edits aren't affected).
function sweepUploads() {
  const refs = JSON.stringify(data)
  for (const f of fs.readdirSync(UPLOAD_DIR)) {
    const p = path.join(UPLOAD_DIR, f)
    try {
      if (!refs.includes(`/uploads/${f}`) && Date.now() - fs.statSync(p).mtimeMs > 3600 * 1000) fs.unlinkSync(p)
    } catch { /* ignore */ }
  }
}
sweepUploads()
setInterval(sweepUploads, 3600 * 1000).unref()

/* ------------------------------------------------------ backup/restore */
app.get('/api/backup', requireAuth, (req, res) => {
  const { users, ...rest } = data
  res.set('Content-Disposition', `attachment; filename="bcs-backup-${now().slice(0, 10)}.json"`)
  res.json({ ...rest, exportedAt: now() })
})

app.post('/api/restore', requireAuth, (req, res) => {
  const b = req.body || {}
  if (!Array.isArray(b.products)) throw new HttpError(400, 'That file is not a valid BCS backup.')
  const next = { settings: { ...seedSettings(), ...cleanSettings(SETTINGS_KEYS, b.settings) }, users: data.users }
  for (const c of CONTENT) {
    next[c] = (Array.isArray(b[c]) ? b[c] : []).flatMap((x) => {
      try { return [{ id: String(x.id || newId()).slice(0, 40), ...clean(c, x), createdAt: x.createdAt || now(), updatedAt: now() }] } catch { return [] }
    })
  }
  next.enquiries = (Array.isArray(b.enquiries) ? b.enquiries : []).flatMap((x) => {
    try { return [{ id: String(x.id || newId()).slice(0, 40), ...clean('enquiries', x), status: ['new', 'contacted', 'closed'].includes(x.status) ? x.status : 'new', createdAt: x.createdAt || now() }] } catch { return [] }
  })
  data = next
  persist()
  res.json({ ok: true })
})

app.post('/api/reset-all', requireAuth, (req, res) => {
  data = { settings: seedSettings(), enquiries: [], users: data.users }
  for (const c of CONTENT) data[c] = copy(SEEDS[c])
  persist()
  res.json({ ok: true })
})

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }))

/* ------------------------------------------------- frontend (production) */
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR, { index: false, maxAge: '1h' }))
  app.get('*', (req, res) => res.sendFile(path.join(DIST_DIR, 'index.html')))
}

/* -------------------------------------------------------------- errors */
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: err.code === 'LIMIT_FILE_SIZE' ? 'File is too large (max 10 MB).' : err.message })
  }
  if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Request is too large.' })
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.message })
  console.error(err)
  res.status(500).json({ error: 'Something went wrong on the server.' })
})

app.listen(PORT, () => console.log(`✓ BCS server running on http://localhost:${PORT}${fs.existsSync(DIST_DIR) ? '' : ' (API only; run "npm run build" to serve the site)'}`))

export { SCHEMAS }
