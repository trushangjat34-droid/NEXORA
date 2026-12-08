import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { db, wipeEverything } from '../storage/db'
import { getProfile } from '../storage/auth'
import { useLive, useToast } from '../lib/hooks'
import { ConfirmDialog, StatusPill, fmtSize, useOnline } from '../ui/common'

export function Settings() {
  const profile = useLive(getProfile, undefined)
  const [name, setName] = useState(''); const toast = useToast(); const nav = useNavigate(); const online = useOnline()
  const [usage, setUsage] = useState<{ used: number; quota: number } | null>(null)
  const [persist, setPersist] = useState<boolean | null>(null)
  const [ask, setAsk] = useState(false)
  useEffect(() => { if (profile) setName(profile.name) }, [profile])
  useEffect(() => {
    navigator.storage?.estimate?.().then(e => setUsage({ used: e.usage ?? 0, quota: e.quota ?? 0 }))
    navigator.storage?.persisted?.().then(setPersist)
  }, [])
  const offlineReady = 'serviceWorker' in navigator && !!navigator.serviceWorker.controller

  return (
    <div className="stack">
      <div><h1>Settings</h1></div>
      <section className="card"><h3>Profile</h3>
        <label className="field">Your name<input className="input" value={name} onChange={e => setName(e.target.value)} /></label>
        <button className="btn btn-primary" style={{ marginTop: 12 }} disabled={name.trim().length < 2 || name.trim() === profile?.name}
          onClick={async () => { await db.profile.update('me', { name: name.trim() }); toast('Name updated.') }}>Save name</button>
      </section>
      <section className="card"><h3>Offline and status</h3>
        <div className="list">
          <div className="row"><span>Connection</span><div className="spacer" /><StatusPill /></div>
          <div className="row"><span>Offline mode</span><div className="spacer" /><span className={`badge ${offlineReady ? 'ok' : ''}`}>{offlineReady ? 'Ready' : online ? 'Setting up. Reload once to finish.' : 'Not ready'}</span></div>
        </div>
        <p className="small muted" style={{ margin: 0 }}>Once the app is cached by your browser, it opens without internet and your saved work stays available.</p>
      </section>
      <section className="card"><h3>Storage on this device</h3>
        <p>{usage ? <>Using <strong>{fmtSize(usage.used)}</strong> of about {fmtSize(usage.quota)} available to this browser.</> : 'Storage information is not available in this browser.'}</p>
        <div className="row"><span>Protected from automatic clean-up</span><div className="spacer" />
          {persist ? <span className="badge ok">Yes</span> : <button className="btn btn-secondary btn-sm" onClick={async () => { const ok = await navigator.storage?.persist?.(); setPersist(!!ok); toast(ok ? 'Storage is now protected.' : 'Your browser did not grant this. It may be granted after more use.') }}>Request protection</button>}</div>
      </section>
      <section className="card"><h3>Privacy and security</h3>
        <ul className="muted" style={{ margin: 0, paddingLeft: 20 }}>
          <li>Files, history and templates are stored only in this browser.</li>
          <li>Your password is stored as a salted hash, never as plain text.</li>
          <li>There are no analytics and no third-party scripts. The app is restricted from contacting other websites.</li>
          <li>Stored files are not yet encrypted. Anyone who can use this browser profile on this computer could access them. Encryption is planned for a later version.</li>
        </ul>
      </section>
      <section className="card"><h3>Delete all data</h3>
        <p className="muted">Permanently removes your account, files, history and templates from this browser.</p>
        <button className="btn btn-danger" onClick={() => setAsk(true)}>Delete everything</button>
      </section>
      <p className="small muted">NEXORA version 1.0 · app shell</p>
      {ask && <ConfirmDialog danger title="Delete everything?" body="This cannot be undone. You will need to create a new workspace afterwards." confirmLabel="Delete everything" onCancel={() => setAsk(false)}
        onConfirm={async () => { await wipeEverything(); nav('/'); location.reload() }} />}
    </div>
  )
}
