import { useRef, useState, type DragEvent } from 'react'
import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import { db, logHistory } from '../storage/db'
import { useLive, useToast } from '../lib/hooks'
import { EmptyState, ToolIcon, fmtSize, fmtTime } from '../ui/common'
import { Icon } from '../ui/Icon'
import { TOOLS } from '../registry/tools'
import { downloadBlob } from '../lib/download'

const MAX = 100 * 1024 * 1024

export function ToolWorkspace() {
  const { toolId } = useParams()
  const tool = TOOLS.find(t => t.path === toolId)
  const [sp] = useSearchParams()
  const toast = useToast()
  const input = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)
  const [progress, setProgress] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [task, setTask] = useState(''); const [text, setText] = useState(sp.get('q') ?? '')

  const id = tool?.id ?? ''
  const files = useLive(() => db.files.where('toolId').equals(id).reverse().sortBy('at'), [], [id])
  const history = useLive(() => db.history.where('toolId').equals(id).reverse().sortBy('at'), [], [id])

  if (!tool) return <Navigate to="/app/tools" replace />

  const exts = tool.formats.filter(f => f.startsWith('.'))
  async function addFiles(list: FileList | File[]) {
    setError('')
    for (const f of Array.from(list)) {
      const ext = '.' + (f.name.split('.').pop() ?? '').toLowerCase()
      if (exts.length && !exts.includes(ext)) { setError(`“${f.name}” is not a supported file type here. Please use: ${exts.join(', ')}.`); continue }
      if (f.size > MAX) { setError(`“${f.name}” is larger than 100 MB. Please choose a smaller file.`); continue }
      setProgress(10)
      try {
        const buf = await f.arrayBuffer(); setProgress(60)
        await db.files.add({ toolId: id, name: f.name, size: f.size, type: f.type, at: Date.now(), blob: new Blob([buf], { type: f.type }) })
        await logHistory({ toolId: id, kind: 'file-saved', title: `Saved file ${f.name}` })
        setProgress(100); toast(`“${f.name}” was saved on this device. The original is never changed.`)
      } catch { setError('We could not save that file on this device. Your browser storage may be full. Please remove some files and try again.') }
      setTimeout(() => setProgress(null), 600)
    }
  }
  const onDrop = (e: DragEvent) => { e.preventDefault(); setOver(false); addFiles(e.dataTransfer.files) }

  async function saveTemplate() {
    if (!text.trim()) return
    await db.templates.add({ toolId: id, title: text.trim().slice(0, 60), instruction: text.trim(), at: Date.now() })
    await logHistory({ toolId: id, kind: 'template-saved', title: `Saved template “${text.trim().slice(0, 40)}”` })
    toast('Template saved. You can find it in My Templates.')
  }
  async function saveTask() {
    if (!text.trim()) return
    await logHistory({ toolId: id, kind: 'task-saved', title: `${tool!.tasks.find(t => t.id === task)?.label ?? 'Task'}: ${text.trim().slice(0, 80)}` })
    toast(`Instruction saved to History. It will run when ${tool!.name} is released in ${tool!.availableIn}.`)
  }

  return (
    <div className="stack">
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <ToolIcon tool={tool} size={26} />
        <div><h1 style={{ marginBottom: 4 }}>{tool.name}</h1><p className="muted" style={{ margin: 0 }}>{tool.description}</p></div>
      </div>

      <div className="notice" role="note"><Icon name="spark" size={20} />
        <div><strong>Processing is not active yet.</strong> This workspace is ready for your files and instructions, but {tool.name} will only start working in version {tool.availableIn}. Until then nothing is processed, and no results are shown.</div></div>

      <div className="grid g2" style={{ alignItems: 'start' }}>
        <div className="stack">
          <section className="card">
            <h3>1. Add your file</h3>
            <div className={`dropzone${over ? ' over' : ''}`} onDragOver={e => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)} onDrop={onDrop}>
              <span className="tile blue" style={{ margin: '0 auto 8px' }}><Icon name="upload" /></span>
              <div><strong style={{ color: 'var(--navy)' }}>Drag a file here</strong> or</div>
              <button className="btn btn-secondary" style={{ marginTop: 10 }} onClick={() => input.current?.click()}>Choose a file</button>
              <input ref={input} type="file" hidden multiple accept={exts.join(',')} onChange={e => { if (e.target.files) addFiles(e.target.files); e.target.value = '' }} />
              <div className="small muted" style={{ marginTop: 10 }}>Supported: {tool.formats.join(', ')} · up to 100 MB · stays on this device</div>
            </div>
            {progress !== null && <div className="progress" style={{ marginTop: 12 }} role="progressbar" aria-valuenow={progress}><div style={{ width: `${progress}%` }} /></div>}
            {error && <div className="err-text" role="alert">{error}</div>}
            <h4 style={{ marginTop: 20 }}>Files in this tool</h4>
            {files.length === 0 ? <EmptyState icon="file" title="No files yet">Add a file above to get started.</EmptyState> :
              <div className="list">{files.map(f => (
                <div className="row" key={f.id}><div><div style={{ fontWeight: 600 }}>{f.name}</div><div className="small muted">{fmtSize(f.size)} · {fmtTime(f.at)}</div></div><div className="spacer" />
                  <button className="btn btn-secondary btn-sm" onClick={() => downloadBlob(f.blob, f.name)}>Download original</button>
                  <button className="btn btn-danger btn-sm" aria-label={`Delete ${f.name}`} onClick={async () => { await db.files.delete(f.id!); toast('File deleted from this device.') }}><Icon name="trash" size={14} /></button></div>))}</div>}
          </section>

          <section className="card">
            <h3>2. Choose a task</h3>
            <select className="select" value={task} onChange={e => setTask(e.target.value)} aria-label="Task"><option value="">Select a task…</option>{tool.tasks.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}</select>
            <h3 style={{ marginTop: 20 }}>3. Describe what you need</h3>
            <textarea className="textarea" value={text} onChange={e => setText(e.target.value)} placeholder="Write in simple English…" aria-label="Instruction" />
            <div className="small muted" style={{ marginTop: 8 }}>Examples (click to use):</div>
            <div className="chips" style={{ marginTop: 6 }}>{tool.examples.map(x => <button key={x} className="chip" onClick={() => setText(x)}>{x}</button>)}</div>
            <div className="row wrap" style={{ marginTop: 16 }}>
              <button className="btn btn-primary" disabled title={`Available in ${tool.availableIn}`}>Run task (available in {tool.availableIn})</button>
              <button className="btn btn-secondary" onClick={saveTask} disabled={!text.trim()}>Save instruction</button>
              <button className="btn btn-ghost" onClick={saveTemplate} disabled={!text.trim()}>Save as template</button>
            </div>
          </section>
        </div>

        <div className="stack">
          <section className="card"><h3>4. Progress</h3>
            <div className="small muted">Processing status will appear here once this tool is active. Nothing is running now.</div></section>
          <section className="card"><h3>5. Result preview</h3>
            <EmptyState icon="table" title="No result yet">Results are shown here for your review before you download anything.</EmptyState></section>
          <section className="card"><h3>6. Download</h3>
            <div className="small muted">Result downloads will be offered here. You can already download your original files from the list on the left.</div></section>
          <section className="card"><h3>History for this tool</h3>
            {history.length === 0 ? <EmptyState icon="clock" title="No history yet">Files and instructions you save will be listed here.</EmptyState> :
              <div className="list">{history.slice(0, 8).map(h => <div key={h.id}><div style={{ fontWeight: 600 }}>{h.title}</div><div className="small muted">{fmtTime(h.at)}</div></div>)}</div>}</section>
        </div>
      </div>
    </div>
  )
}
