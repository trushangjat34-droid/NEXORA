import { useState } from 'react'
import { db } from '../storage/db'
import { useLive, useToast } from '../lib/hooks'
import { ConfirmDialog, EmptyState, fmtSize, fmtTime } from '../ui/common'
import { toolById } from '../registry/tools'
import { downloadBlob } from '../lib/download'

export function Workspace() {
  const files = useLive(() => db.files.orderBy('at').reverse().toArray(), [])
  const toast = useToast()
  const [del, setDel] = useState<number | null>(null)
  return (
    <div className="stack">
      <div><h1>My Workspace</h1><p className="muted">Every file you have added, stored privately in this browser. Originals are never changed.</p></div>
      <div className="card">
        {files.length === 0 ? <EmptyState icon="folder" title="Your workspace is empty">Open any tool and add a file. It will be listed here.</EmptyState> :
          <div className="list">{files.map(f => (
            <div className="row wrap" key={f.id}><div><div style={{ fontWeight: 600 }}>{f.name}</div><div className="small muted">{toolById(f.toolId)?.name} · {fmtSize(f.size)} · {fmtTime(f.at)}</div></div><div className="spacer" />
              <button className="btn btn-secondary btn-sm" onClick={() => downloadBlob(f.blob, f.name)}>Download</button>
              <button className="btn btn-danger btn-sm" onClick={() => setDel(f.id!)}>Delete</button></div>))}</div>}
      </div>
      {del !== null && <ConfirmDialog danger title="Delete this file?" body="It will be removed from this device permanently." confirmLabel="Delete file" onCancel={() => setDel(null)}
        onConfirm={async () => { await db.files.delete(del); setDel(null); toast('File deleted.') }} />}
    </div>
  )
}
