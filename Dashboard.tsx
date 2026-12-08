import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { db, logHistory } from '../storage/db'
import { getProfile } from '../storage/auth'
import { useLive } from '../lib/hooks'
import { EmptyState, ToolIcon, fmtSize, fmtTime } from '../ui/common'
import { Icon } from '../ui/Icon'
import { COMING_SOON, TOOLS, routeTask, toolById } from '../registry/tools'

const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening' }

export function Dashboard() {
  const nav = useNavigate()
  const [q, setQ] = useState(''); const [miss, setMiss] = useState(false)
  const profile = useLive(getProfile, undefined)
  const history = useLive(() => db.history.orderBy('at').reverse().limit(5).toArray(), [])
  const files = useLive(() => db.files.orderBy('at').reverse().limit(4).toArray(), [])
  const templates = useLive(() => db.templates.orderBy('at').reverse().limit(4).toArray(), [])
  const counts = useLive(async () => ({ files: await db.files.count(), tasks: await db.history.where('kind').equals('task-saved').count(), templates: await db.templates.count() }), { files: 0, tasks: 0, templates: 0 })

  async function go(e: FormEvent) {
    e.preventDefault()
    const tool = routeTask(q)
    if (!tool) return setMiss(true)
    await logHistory({ toolId: tool.id, kind: 'task-routed', title: `Opened ${tool.name}: ${q.slice(0, 80)}` })
    nav(`/app/tools/${tool.path}?q=${encodeURIComponent(q)}`)
  }

  return (
    <div className="stack">
      <div><h1>{greet()}{profile ? `, ${profile.name.split(' ')[0]}` : ''}</h1><p className="muted">Pick a tool below, or describe what you need and NEXORA will point you to the right one.</p></div>

      <form className="ask" onSubmit={go}>
        <label className="field" style={{ fontSize: 18 }}>What work do you want to complete today?
          <div className="row" style={{ marginTop: 8 }}>
            <input className="input" style={{ margin: 0 }} value={q} onChange={e => { setQ(e.target.value); setMiss(false) }} placeholder="For example: remove duplicate rows from my sales file" />
            <button className="btn btn-primary" disabled={!q.trim()}>Find the tool <Icon name="arrow" size={16} /></button>
          </div>
        </label>
        {miss && <div className="err-text">I could not match that to a tool. Try mentioning a file type or action, such as “spreadsheet”, “email” or “summarise PDF”.</div>}
        <div className="chips">{['Remove duplicates from my spreadsheet', 'Write a follow-up email', 'Summarise a PDF', 'Create a weekly report'].map(s => <button type="button" className="chip" key={s} onClick={() => { setQ(s); setMiss(false) }}>{s}</button>)}</div>
        <p className="small muted" style={{ margin: '12px 0 0' }}>This matches keywords on your device. It does not use AI and sends nothing anywhere.</p>
      </form>

      <section>
        <div className="row"><h3 style={{ margin: 0 }}>Your tools</h3><div className="spacer" /><Link to="/app/tools" className="small">See all</Link></div>
        <div className="grid g3" style={{ marginTop: 12 }}>
          {TOOLS.map(t => (
            <Link key={t.id} to={`/app/tools/${t.path}`} className="card toolcard">
              <div className="row"><ToolIcon tool={t} /><div className="spacer" /><span className="badge soon">Arrives in {t.availableIn}</span></div>
              <div><strong style={{ color: 'var(--navy)' }}>{t.name}</strong><div className="small muted">{t.short}</div></div>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid g2">
        <section className="card"><h3>Recent activity</h3>
          {history.length === 0 ? <EmptyState icon="clock" title="Nothing yet">Your recent actions will appear here.</EmptyState> :
            <div className="list">{history.map(h => <div key={h.id}><div style={{ fontWeight: 600 }}>{h.title}</div><div className="small muted">{toolById(h.toolId)?.name} · {fmtTime(h.at)}</div></div>)}</div>}
        </section>
        <section className="card"><h3>Recently uploaded files</h3>
          {files.length === 0 ? <EmptyState icon="upload" title="No files yet">Open a tool and add a file to see it here.</EmptyState> :
            <div className="list">{files.map(f => <div key={f.id}><div style={{ fontWeight: 600 }}>{f.name}</div><div className="small muted">{fmtSize(f.size)} · {fmtTime(f.at)}</div></div>)}</div>}
        </section>
        <section className="card"><h3>Saved templates</h3>
          {templates.length === 0 ? <EmptyState icon="bookmark" title="No templates yet">Save an instruction you use often and reuse it in one click.</EmptyState> :
            <div className="list">{templates.map(t => <div key={t.id}><div style={{ fontWeight: 600 }}>{t.title}</div><div className="small muted">{toolById(t.toolId)?.name}</div></div>)}</div>}
        </section>
        <section className="card"><h3>Productivity overview</h3>
          <div className="grid g3" style={{ gap: 10 }}>
            {[[counts.files, 'Files saved'], [counts.tasks, 'Tasks saved'], [counts.templates, 'Templates']].map(([n, l]) => <div className="card soft" key={l as string} style={{ padding: 14 }}><div style={{ fontSize: 28, fontWeight: 700, color: 'var(--navy)' }}>{n}</div><div className="small muted">{l}</div></div>)}
          </div>
          <p className="small muted" style={{ margin: '12px 0 0' }}>These are real counts from this device. Time-saved figures will only be shown once tools can process work, and will be labelled as estimates.</p>
        </section>
      </div>

      <section>
        <h3>Coming soon</h3>
        <div className="grid g4" style={{ marginTop: 12 }}>
          {COMING_SOON.map(c => <div className="card toolcard muted-card" key={c.name}><span className="badge soon">{c.phase}</span><strong style={{ color: 'var(--navy)' }}>{c.name}</strong><div className="small muted">{c.note}</div></div>)}
        </div>
      </section>
    </div>
  )
}
