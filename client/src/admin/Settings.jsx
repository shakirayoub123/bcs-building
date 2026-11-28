import { useEffect, useRef, useState } from 'react'
import { Building, Building2, Database, Download, ExternalLink, KeyRound, Loader2, Phone, RotateCcw, Save, Sparkles, Upload } from 'lucide-react'
import { useAuth, useData, useToast } from '../store/store'
import { apiUrl } from '../lib/api'
import { Confirm } from './CrudPage'

const GROUPS = [
  { title: 'Organisation', icon: Building, fields: [
    ['siteName', 'Site name'], ['department', 'Department'], ['tagline', 'Tagline', 'textarea'],
  ] },
  { title: 'Home page hero', icon: Sparkles, fields: [
    ['heroTitle', 'Headline (numbers are highlighted)'], ['heroSubtitle', 'Sub-headline', 'textarea'],
  ] },
  { title: 'Contact details', icon: Phone, fields: [
    ['phone', 'Phone'], ['email', 'Email'], ['website', 'Website'], ['hours', 'Opening hours'],
    ['address', 'Address', 'textarea'], ['mapQuery', 'Google Maps search text'],
  ] },
  { title: 'Directorates (footer & contact page)', icon: Building2, fields: [
    ['srinagarAddress', 'Srinagar directorate address', 'textarea'], ['jammuAddress', 'Jammu directorate address', 'textarea'],
    ['srinagarEmail', 'Srinagar directorate email'], ['jammuEmail', 'Jammu directorate email'],
  ] },
  { title: 'Important portals (footer)', icon: ExternalLink, fields: [
    ['portals', 'One per line: Name | https://link', 'textarea'],
  ] },
]

export default function Settings() {
  const { db, saveSettings, restore, resetAll } = useData()
  const { user, updateCredentials } = useAuth()
  const toast = useToast()
  const [s, setS] = useState(db.settings)
  const [saving, setSaving] = useState(false)
  const [pw, setPw] = useState({ email: user?.email || '', currentPassword: '', newPassword: '', confirm: '' })
  const [pwBusy, setPwBusy] = useState(false)
  const [reset, setReset] = useState(false)
  const fileRef = useRef(null)
  const dirty = JSON.stringify(s) !== JSON.stringify(db.settings)

  useEffect(() => { setS(db.settings) }, [db.settings])

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    try { await saveSettings(s); toast('Settings saved. The website is updated.') } catch (ex) { toast(ex.message, 'error') }
    setSaving(false)
  }

  const changePw = async (e) => {
    e.preventDefault()
    if (pw.newPassword !== pw.confirm) return toast('New passwords don’t match.', 'error')
    setPwBusy(true)
    try {
      const u = await updateCredentials({ email: pw.email, currentPassword: pw.currentPassword, newPassword: pw.newPassword })
      setPw({ email: u.email, currentPassword: '', newPassword: '', confirm: '' })
      toast('Login details updated. Other devices have been signed out.')
    } catch (ex) { toast(ex.message, 'error') }
    setPwBusy(false)
  }

  const doRestore = (file) => {
    if (!file) return
    const r = new FileReader()
    r.onload = async () => {
      try { await restore(JSON.parse(r.result)); toast('Backup restored.') } catch (ex) { toast(ex instanceof SyntaxError ? 'That file is not valid JSON.' : ex.message, 'error') }
    }
    r.readAsText(file)
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <form onSubmit={save} className="space-y-6">
        {GROUPS.map((g) => (
          <section key={g.title} className="card p-6 sm:p-8">
            <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-bold"><g.icon className="h-5 w-5 text-brand-600" />{g.title}</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {g.fields.map(([k, l, t]) => (
                <div key={k} className={t === 'textarea' && g.fields.length % 2 ? 'sm:col-span-2' : ''}>
                  <label className="label" htmlFor={`set-${k}`}>{l}</label>
                  {t === 'textarea'
                    ? <textarea id={`set-${k}`} rows={k === 'portals' ? 5 : 3} className="input resize-y" value={s[k] || ''} onChange={(e) => setS({ ...s, [k]: e.target.value })} />
                    : <input id={`set-${k}`} className="input" value={s[k] || ''} onChange={(e) => setS({ ...s, [k]: e.target.value })} />}
                </div>
              ))}
            </div>
          </section>
        ))}
        <div className={`sticky bottom-4 z-10 flex items-center justify-between gap-4 rounded-2xl bg-ink p-3 pl-5 text-white shadow-lift transition ${dirty ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}>
          <span className="text-sm">You have unsaved changes</span>
          <div className="flex gap-2">
            <button type="button" onClick={() => setS(db.settings)} className="btn py-2 text-white/70 hover:text-white">Discard</button>
            <button disabled={saving} className="btn-primary py-2">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}Save</button>
          </div>
        </div>
      </form>

      <form onSubmit={changePw} className="card p-6 sm:p-8">
        <h3 className="mb-1 flex items-center gap-2 font-display text-lg font-bold"><KeyRound className="h-5 w-5 text-brand-600" />Admin login</h3>
        <p className="mb-5 text-sm text-ink-mute">Change the email or password used to sign in. Leave the new password blank to keep it. Passwords are stored securely hashed on the server.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">Login email</label><input type="email" className="input" value={pw.email} onChange={(e) => setPw({ ...pw, email: e.target.value })} autoComplete="username" /></div>
          <div><label className="label">Current password *</label><input type="password" required className="input" value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} autoComplete="current-password" /></div>
          <div><label className="label">New password (min 8 characters)</label><input type="password" className="input" value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} autoComplete="new-password" /></div>
          <div><label className="label">Confirm new password</label><input type="password" className="input" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} autoComplete="new-password" /></div>
        </div>
        <button disabled={pwBusy} className="btn-dark mt-5">{pwBusy && <Loader2 className="h-4 w-4 animate-spin" />}Update login</button>
      </form>

      <section className="card p-6 sm:p-8">
        <h3 className="mb-1 flex items-center gap-2 font-display text-lg font-bold"><Database className="h-5 w-5 text-brand-600" />Backup & data</h3>
        <p className="mb-5 text-sm text-ink-mute">All content and enquiries are stored on the server. Download a backup regularly. Uploaded photos and PDFs live in the server’s <code className="rounded bg-sand-100 px-1">uploads</code> folder, so back that folder up too.</p>
        <div className="flex flex-wrap gap-3">
          <a href={apiUrl('/api/backup')} className="btn-outline"><Download className="h-4 w-4" />Download backup</a>
          <button onClick={() => fileRef.current.click()} className="btn-outline"><Upload className="h-4 w-4" />Restore backup</button>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={(e) => { doRestore(e.target.files[0]); e.target.value = '' }} />
          <button onClick={() => setReset(true)} className="btn ml-auto border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"><RotateCcw className="h-4 w-4" />Reset all content</button>
        </div>
      </section>

      <Confirm open={reset} title="Reset all content?" text="This restores every section and the settings to the original catalogue content, and deletes all enquiries. Your admin login is kept. Download a backup first if you need one." cta="Reset everything"
        onCancel={() => setReset(false)} onConfirm={async () => { setReset(false); try { await resetAll(); toast('All content reset to defaults.') } catch (ex) { toast(ex.message, 'error') } }} />
    </div>
  )
}
