import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Icon } from '../ui/Icon'
import { Logo, StatusPill, fmtSize } from '../ui/common'
import { TOOLS } from '../registry/tools'
import { getProfile, logout } from '../storage/auth'
import { useLive } from '../lib/hooks'

export function Shell() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  const nav = useNavigate()
  const profile = useLive(getProfile, undefined)
  const [usage, setUsage] = useState<{ used: number; quota: number } | null>(null)

  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [loc.pathname])
  useEffect(() => {
    navigator.storage?.estimate?.().then(e => setUsage({ used: e.usage ?? 0, quota: e.quota ?? 0 }))
  }, [loc.pathname])

  const link = (to: string, icon: string, label: string, end = false) => (
    <NavLink to={to} end={end} className={({ isActive }) => `navlink${isActive ? ' active' : ''}`}><Icon name={icon} size={18} />{label}</NavLink>
  )

  return (
    <div className="shell">
      <aside className={`sidebar${open ? ' open' : ''}`} aria-label="Main navigation">
        <div className="brand"><Logo kind="wordmark" /></div>
        {link('/app', 'home', 'Dashboard', true)}
        {link('/app/tools', 'grid', 'All tools', true)}
        {TOOLS.map(t => (
          <NavLink key={t.id} to={`/app/tools/${t.path}`} className={({ isActive }) => `navlink sub${isActive ? ' active' : ''}`}>{t.name}</NavLink>
        ))}
        {link('/app/workspace', 'folder', 'My Workspace')}
        {link('/app/history', 'clock', 'My History')}
        {link('/app/templates', 'bookmark', 'My Templates')}
        {link('/app/settings', 'gear', 'Settings')}
        {link('/app/help', 'help', 'Help')}
        <div className="sidefoot">
          <div className="row" style={{ gap: 8 }}><Icon name="lock" size={16} /><strong>Stays on this device</strong></div>
          <div className="muted" style={{ marginTop: 4 }}>
            {usage ? `${fmtSize(usage.used)} used` : 'Local storage'}
          </div>
        </div>
      </aside>
      <div>
        <header className="topbar">
          <button className="btn btn-secondary btn-sm menu-btn" onClick={() => setOpen(o => !o)} aria-label="Open menu"><Icon name={open ? 'x' : 'menu'} size={18} /></button>
          <div className="spacer" />
          <StatusPill />
          <span className="badge" title="This build contains the app shell only. AI processing is not active yet."><Icon name="spark" size={14} /> V1 · App shell</span>
          <div className="avatar" title={profile?.name}>{(profile?.name ?? '?').slice(0, 1).toUpperCase()}</div>
          <button className="btn btn-ghost btn-sm" onClick={() => { logout(); nav('/') }}><Icon name="logout" size={16} /> Sign out</button>
        </header>
        <main className="main page" key={loc.pathname}><Outlet /></main>
      </div>
    </div>
  )
}
