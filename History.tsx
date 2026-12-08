import { useState } from 'react'
import { db } from '../storage/db'
import { useLive, useToast } from '../lib/hooks'
import { ConfirmDialog, EmptyState, fmtTime } from '../ui/common'
import { toolById } from '../registry/tools'

const KIND: Record<string, string> = { 'file-saved': 'File saved', 'task-saved': 'Instruction saved', 'task-routed': 'Tool opened', 'template-saved': 'Template saved' }

export function History() {
  const items = useLive(() => db.history.orderBy('at').reverse().toArray(), [])
  const [ask, setAsk] = useState(false); const toast = useToast()
  return (
    <div className="stack">
      <div className="row"><div><h1>My History</h1><p className="muted" style={{ margin: 0 }}>Actions you have taken on this device.</p></div><div className="spacer" />
        <button className="btn btn-danger" disabled={!items.length} onClick={() => setAsk(true)}>Clear history</button></div>
      <div className="card">
        {items.length === 0 ? <EmptyState icon="clock" title="No history yet">Your actions will be listed here.</EmptyState> :
          <div className="list">{items.map(h => <div className="row wrap" key={h.id}><span className="badge">{KIND[h.kind]}</span><div><div style={{ fontWeight: 600 }}>{h.title}</div><div className="small muted">{toolById(h.toolId)?.name} · {fmtTime(h.at)}</div></div></div>)}</div>}
      </div>
      {ask && <ConfirmDialog danger title="Clear all history?" body="Your files and templates are not affected." confirmLabel="Clear history" onCancel={() => setAsk(false)}
        onConfirm={async () => { await db.history.clear(); setAsk(false); toast('History cleared.') }} />}
    </div>
  )
}
