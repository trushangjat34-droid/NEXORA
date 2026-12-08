import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { db } from '../storage/db'
import { useLive, useToast } from '../lib/hooks'
import { EmptyState, fmtTime } from '../ui/common'
import { TOOLS, toolById } from '../registry/tools'

export function Templates() {
  const items = useLive(() => db.templates.orderBy('at').reverse().toArray(), [])
  const toast = useToast(); const nav = useNavigate()
  const [toolId, setToolId] = useState(TOOLS[0].id); const [title, setTitle] = useState(''); const [text, setText] = useState('')
  async function add() {
    if (!text.trim()) return
    await db.templates.add({ toolId, title: title.trim() || text.trim().slice(0, 60), instruction: text.trim(), at: Date.now() })
    setTitle(''); setText(''); toast('Template saved.')
  }
  return (
    <div className="stack">
      <div><h1>My Templates</h1><p className="muted">Save instructions you use often and reuse them in one click.</p></div>
      <section className="card"><h3>New template</h3>
        <div className="grid g2">
          <label className="field">Tool<select className="select" value={toolId} onChange={e => setToolId(e.target.value)}>{TOOLS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</select></label>
          <label className="field">Name (optional)<input className="input" value={title} onChange={e => setTitle(e.target.value)} /></label>
        </div>
        <label className="field" style={{ marginTop: 12 }}>Instruction<textarea className="textarea" value={text} onChange={e => setText(e.target.value)} placeholder="For example: Make this email sound more polite and professional" /></label>
        <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={add} disabled={!text.trim()}>Save template</button>
      </section>
      <div className="card">
        {items.length === 0 ? <EmptyState icon="bookmark" title="No templates yet">Create one above, or save an instruction from any tool.</EmptyState> :
          <div className="list">{items.map(t => (
            <div className="row wrap" key={t.id}><div><div style={{ fontWeight: 600 }}>{t.title}</div><div className="small muted">{toolById(t.toolId)?.name} · {fmtTime(t.at)}</div><div className="small">{t.instruction}</div></div><div className="spacer" />
              <button className="btn btn-secondary btn-sm" onClick={() => nav(`/app/tools/${toolById(t.toolId)!.path}?q=${encodeURIComponent(t.instruction)}`)}>Use</button>
              <button className="btn btn-danger btn-sm" onClick={async () => { await db.templates.delete(t.id!); toast('Template deleted.') }}>Delete</button></div>))}</div>}
      </div>
    </div>
  )
}
