// Field whitelists + validation for every collection the admin can edit.
// Anything not listed here is dropped, so clients can't write arbitrary data.

export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status }
}

const str = (max = 300) => ({ t: 'str', max })
const text = (max = 6000) => ({ t: 'str', max })
const bool = { t: 'bool' }
const date = { t: 'date' }
const media = { t: 'media' } // uploaded file or bundled image
const link = { t: 'link' }
const email = { t: 'email' }
const oneOf = (...values) => ({ t: 'enum', values })

export const SCHEMAS = {
  products: {
    fields: { name: str(), category: str(), short: text(600), description: text(), specs: text(), highlights: text(), image: media, featured: bool },
    required: ['name', 'category', 'short'],
  },
  gallery: {
    fields: { caption: str(300), category: str(), image: media },
    required: ['caption', 'category', 'image'],
  },
  events: {
    fields: { title: str(), type: str(), date, location: str(), description: text(), image: media },
    required: ['title', 'type'],
  },
  announcements: {
    fields: { title: str(), tag: str(), date, body: text(), pinned: bool },
    required: ['title', 'tag', 'date', 'body'],
  },
  savings: {
    fields: { group: str(), innovative: str(), conventional: str(), saving: str(20) },
    required: ['group', 'innovative', 'conventional', 'saving'],
  },
  notices: {
    fields: { title: str(500), wing: str(), type: str(), date, link, file: media, isNew: bool, ticker: bool },
    required: ['title', 'wing', 'type', 'date'],
  },
  leadership: {
    fields: { name: str(), group: oneOf('Dignitary', 'Director'), role: str(), org: str(), wing: str(), email, photo: media, photoCredit: str(200) },
    required: ['name', 'group', 'role'],
  },
  enquiries: {
    fields: { name: str(120), phone: str(20), email, interest: str(200), message: text(3000), source: str(120) },
    required: ['name', 'phone'],
  },
}

const MEDIA_RE = /^\/(uploads|images)\/[\w.-]+$/
const URL_RE = /^https?:\/\/[^\s<>"']+$/i
const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/
const DATE_RE = /^\d{4}-\d{2}-\d{2}/

export function clean(col, body = {}) {
  const schema = SCHEMAS[col]
  if (!schema) throw new HttpError(404, 'Unknown collection.')
  const out = {}
  for (const [k, f] of Object.entries(schema.fields)) {
    const raw = body[k]
    if (f.t === 'bool') { out[k] = raw === true || raw === 'true'; continue }
    const v = raw == null ? '' : String(raw).trim()
    if (f.t === 'str') out[k] = v.slice(0, f.max)
    else if (f.t === 'enum') {
      if (v && !f.values.includes(v)) throw new HttpError(400, `“${k}” must be one of: ${f.values.join(', ')}.`)
      out[k] = v
    } else if (f.t === 'date') {
      if (v && !DATE_RE.test(v)) throw new HttpError(400, `“${k}” must be a date (YYYY-MM-DD).`)
      out[k] = v.slice(0, 10)
    } else if (f.t === 'media') {
      if (v && !MEDIA_RE.test(v) && !URL_RE.test(v)) throw new HttpError(400, `“${k}” must be an uploaded file or a web link.`)
      out[k] = v
    } else if (f.t === 'link') {
      if (v && !URL_RE.test(v)) throw new HttpError(400, `“${k}” must start with http:// or https://.`)
      out[k] = v
    } else if (f.t === 'email') {
      if (v && !EMAIL_RE.test(v)) throw new HttpError(400, 'Please enter a valid email address.')
      out[k] = v.slice(0, 200)
    }
  }
  const missing = schema.required.find((k) => out[k] === '' || out[k] == null)
  if (missing) throw new HttpError(400, `“${missing}” is required.`)
  if (col === 'enquiries' && !/^[0-9+\-\s()]{7,20}$/.test(out.phone)) throw new HttpError(400, 'Please enter a valid phone number.')
  return out
}

export function cleanSettings(allowedKeys, body = {}) {
  const out = {}
  for (const k of allowedKeys) {
    if (body[k] === undefined) continue
    out[k] = String(body[k] ?? '').trim().slice(0, 4000)
  }
  return out
}
