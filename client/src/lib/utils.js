export const cn = (...c) => c.filter(Boolean).join(' ')

export const lines = (s) => (s || '').split('\n').map((x) => x.trim()).filter(Boolean)

export const inr = (n) => '₹' + Math.round(n || 0).toLocaleString('en-IN')

export function fmtDate(d, opts = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!d) return ''
  const dt = new Date(d)
  return isNaN(dt) ? d : dt.toLocaleDateString('en-IN', opts)
}

export function timeAgo(iso) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000
  if (s < 60) return 'just now'
  if (s < 3600) return `${Math.floor(s / 60)}m ago`
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`
  if (s < 604800) return `${Math.floor(s / 86400)}d ago`
  return fmtDate(iso)
}

// Parse "25–30" / "25-30" / "40" to [min, max]
export function savingRange(s) {
  const n = String(s).split(/[–-]/).map((x) => parseFloat(x)).filter((x) => !isNaN(x))
  if (!n.length) return [0, 0]
  return [n[0], n[1] ?? n[0]]
}

// Resize a photo in the browser to a web-friendly JPEG Blob before uploading it
export function compressImage(file, max = 1800, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = () => {
      const im = new Image()
      im.onerror = reject
      im.onload = () => {
        const scale = Math.min(1, max / Math.max(im.width, im.height))
        const c = document.createElement('canvas')
        c.width = Math.round(im.width * scale)
        c.height = Math.round(im.height * scale)
        const ctx = c.getContext('2d')
        ctx.fillStyle = '#fff' // transparent PNGs would otherwise turn black as JPEG
        ctx.fillRect(0, 0, c.width, c.height)
        ctx.drawImage(im, 0, 0, c.width, c.height)
        c.toBlob((b) => (b ? resolve(b) : reject(new Error('encode'))), 'image/jpeg', quality)
      }
      im.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

export function download(filename, text, type = 'application/json') {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type }))
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

// Open an attached notice. Uploaded files are data URLs, which browsers won't open directly, so convert to a blob first.
export function openFile(src) {
  if (!src) return
  if (!src.startsWith('data:')) { window.open(src, '_blank', 'noopener'); return }
  const [head, b64] = src.split(',')
  const mime = head.match(/data:([^;]+)/)?.[1] || 'application/octet-stream'
  const bin = atob(b64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  const url = URL.createObjectURL(new Blob([bytes], { type: mime }))
  window.open(url, '_blank', 'noopener')
  setTimeout(() => URL.revokeObjectURL(url), 60000)
}

export const initials = (name = '') =>
  name.replace(/^(Shri|Smt|Ms|Mr|Mrs|Dr|Ar|Er)\.?\s+/i, '').split(/[\s,]+/).filter((w) => /^[A-Z]/.test(w) && w !== 'IAS').slice(0, 2).map((w) => w[0]).join('')
