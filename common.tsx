import { useEffect, useState, type ReactNode } from 'react'
import { Icon } from './Icon'
import type { ToolManifest } from '../registry/tools'

export function Logo({ kind = 'wordmark', height, className }: { kind?: 'wordmark' | 'mark' | 'lockup'; height?: number; className?: string }) {
  return <img src={`/brand/nexora-${kind}.png`} alt="NEXORA" className={className} style={height ? { height, width: 'auto' } : undefined} />
}

export function useOnline() {
  const [on, setOn] = useState(navigator.onLine)
  useEffect(() => {
    const u = () => setOn(true), d = () => setOn(false)
    window.addEventListener('online', u); window.addEventListener('offline', d)
    return () => { window.removeEventListener('online', u); window.removeEventListener('offline', d) }
  }, [])
  return on
}

export function StatusPill() {
  const on = useOnline()
  return (
    <span className={`badge ${on ? 'ok' : 'off'}`} title={on ? 'You are connected. NEXORA does not need the internet to open saved work.' : 'You are offline. Saved work is still available.'}>
      <Icon name={on ? 'wifi' : 'wifioff'} size={14} /> {on ? 'Online' : 'Offline'}
    </span>
  )
}

export function ToolIcon({ tool, size = 22 }: { tool: Pick<ToolManifest, 'icon' | 'accent'>; size?: number }) {
  return <span className={`tile ${tool.accent}`}><Icon name={tool.icon} size={size} /></span>
}

export function EmptyState({ icon, title, children }: { icon: string; title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <span className="tile blue"><Icon name={icon} /></span>
      <strong style={{ color: 'var(--navy)' }}>{title}</strong>
      <div className="small">{children}</div>
    </div>
  )
}

export function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 3000); return () => clearTimeout(t) }, [onDone])
  return <div className="toast" role="status">{message}</div>
}

export function ConfirmDialog(p: { title: string; body: string; confirmLabel: string; danger?: boolean; onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="modal-bg" role="dialog" aria-modal="true" aria-label={p.title}>
      <div className="modal">
        <h3>{p.title}</h3><p className="muted">{p.body}</p>
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button className="btn btn-secondary" onClick={p.onCancel}>Cancel</button>
          <button className={`btn ${p.danger ? 'btn-danger' : 'btn-primary'}`} onClick={p.onConfirm}>{p.confirmLabel}</button>
        </div>
      </div>
    </div>
  )
}

export const fmtSize = (n: number) => n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`
export const fmtTime = (t: number) => new Date(t).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
