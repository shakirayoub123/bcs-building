// Thin fetch wrapper for the BCS Node API.
export class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status }
}

export const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')
export const apiUrl = (path) => `${API_BASE}${path}`

export async function api(path, { method = 'GET', body, form } = {}) {
  const headers = { 'X-BCS': '1' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  let res
  try {
    res = await fetch(`${API_BASE}/api${path}`, {
      method,
      headers,
      credentials: API_BASE ? 'include' : 'same-origin',
      body: form || (body !== undefined ? JSON.stringify(body) : undefined),
    })
  } catch {
    throw new ApiError(0, 'Can’t reach the server. Check your connection and try again.')
  }
  const isJson = res.headers.get('content-type')?.includes('application/json')
  const data = isJson ? await res.json() : null
  if (!res.ok) throw new ApiError(res.status, data?.error || `Request failed (${res.status}).`)
  return data
}

export async function uploadFile(fileOrBlob, filename) {
  const form = new FormData()
  form.append('file', fileOrBlob, filename || fileOrBlob.name || 'upload')
  const { url } = await api('/upload', { method: 'POST', form })
  return API_BASE && url.startsWith('/') ? `${API_BASE}${url}` : url
}
