import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createAccount, hasAccount, login } from '../storage/auth'
import { wipeEverything } from '../storage/db'
import { ConfirmDialog, Logo } from '../ui/common'

export function Auth() {
  const nav = useNavigate()
  const [exists, setExists] = useState<boolean | null>(null)
  const [name, setName] = useState(''); const [pw, setPw] = useState(''); const [pw2, setPw2] = useState('')
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false); const [reset, setReset] = useState(false)

  useEffect(() => { hasAccount().then(setExists) }, [])

  async function submit(e: FormEvent) {
    e.preventDefault(); setErr('')
    if (!exists) {
      if (name.trim().length < 2) return setErr('Please enter your name.')
      if (pw.length < 8) return setErr('Please choose a password with at least 8 characters.')
      if (pw !== pw2) return setErr('The two passwords do not match.')
    }
    setBusy(true)
    try {
      if (!exists) { await createAccount(name, pw); nav('/app', { replace: true }) }
      else if (await login(pw)) nav('/app', { replace: true })
      else setErr('That password is not correct. Please try again.')
    } catch { setErr('Something went wrong on this device. Please try again.') }
    setBusy(false)
  }

  if (exists === null) return <div className="splash"><Logo kind="mark" /></div>

  return (
    <div className="auth-wrap">
      <div className="card auth-card">
        <Logo kind="lockup" className="logo" />
        <h2 className="center">{exists ? 'Welcome back' : 'Create your workspace'}</h2>
        <p className="muted center small">{exists ? 'Enter your password to open your workspace on this device.' : 'Your workspace is private to this device. Nothing is uploaded to a server.'}</p>
        <form onSubmit={submit} className="stack">
          {!exists && <label className="field">Your name<input className="input" value={name} onChange={e => setName(e.target.value)} autoComplete="name" /></label>}
          <label className="field">Password<input className="input" type="password" value={pw} onChange={e => setPw(e.target.value)} autoComplete={exists ? 'current-password' : 'new-password'} /></label>
          {!exists && <label className="field">Confirm password<input className="input" type="password" value={pw2} onChange={e => setPw2(e.target.value)} autoComplete="new-password" /></label>}
          {err && <div className="err-text" role="alert">{err}</div>}
          <button className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={busy}>{busy ? 'Please wait…' : exists ? 'Sign in' : 'Create workspace'}</button>
        </form>
        {!exists && <p className="small muted" style={{ marginTop: 16 }}>There is no password recovery because nothing is stored on a server. Please keep your password safe.</p>}
        {exists && <p className="small center" style={{ marginTop: 16 }}><button className="btn btn-ghost btn-sm" onClick={() => setReset(true)}>Forgot password? Erase and start over</button></p>}
        <p className="small center"><Link to="/">Back to home</Link></p>
      </div>
      {reset && <ConfirmDialog danger title="Erase everything on this device?" body="This permanently deletes your workspace, files, history and templates from this browser. It cannot be undone." confirmLabel="Erase everything"
        onCancel={() => setReset(false)} onConfirm={async () => { await wipeEverything(); location.reload() }} />}
    </div>
  )
}
