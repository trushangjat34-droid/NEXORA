import { COMING_SOON, TOOLS } from '../registry/tools'

const FAQ = [
  ['Where are my files stored?', 'Only in this browser on this device. NEXORA has no server that receives your files.'],
  ['Why does “Run task” say it is not available?', 'This is version 1, the app shell. Each tool is switched on in a later version. We do not show fake results.'],
  ['Does it need the internet?', 'Only for the first visit and for updates. After that the app opens offline.'],
  ['I forgot my password.', 'Passwords cannot be recovered because nothing is stored on a server. On the sign-in page you can erase local data and start over.'],
  ['Can I use it on another computer?', 'Not yet. Each browser keeps its own separate workspace. Backup and restore is planned for a later version.']
]

export function Help() {
  return (
    <div className="stack">
      <div><h1>Help and user guide</h1><p className="muted">Using NEXORA takes five simple steps.</p></div>
      <section className="card"><ol style={{ margin: 0, paddingLeft: 20, lineHeight: 2 }}>
        <li>Open a tool from the sidebar, or describe your task on the dashboard.</li>
        <li>Add your file.</li>
        <li>Choose a task.</li>
        <li>Describe what you need in simple English. Click an example if you are unsure.</li>
        <li>Review the result, then download it.</li>
      </ol></section>
      <section className="card"><h3>Tool availability</h3>
        <div className="list">{TOOLS.map(t => <div className="row" key={t.id}><strong>{t.name}</strong><div className="spacer" /><span className="badge soon">Arrives in {t.availableIn}</span></div>)}
          {COMING_SOON.map(c => <div className="row" key={c.name}><span>{c.name}</span><div className="spacer" /><span className="badge soon">{c.phase}</span></div>)}</div>
      </section>
      <section className="card"><h3>Good to know</h3>
        <div className="list">{FAQ.map(([q, a]) => <div key={q}><strong style={{ color: 'var(--navy)' }}>{q}</strong><div className="muted">{a}</div></div>)}</div>
      </section>
    </div>
  )
}
