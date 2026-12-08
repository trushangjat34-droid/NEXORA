import { Link } from 'react-router-dom'
import { COMING_SOON, TOOLS } from '../registry/tools'
import { ToolIcon } from '../ui/common'

export function Tools() {
  return (
    <div className="stack">
      <div><h1>All tools</h1><p className="muted">Each tool has its own workspace. In this version (V1) you can open every workspace and save files and instructions. Processing is switched on tool by tool in later versions.</p></div>
      <div className="grid g3">
        {TOOLS.map(t => (
          <Link key={t.id} to={`/app/tools/${t.path}`} className="card toolcard">
            <div className="row"><ToolIcon tool={t} /><div className="spacer" /><span className="badge soon">Arrives in {t.availableIn}</span></div>
            <div><h3 style={{ marginBottom: 4 }}>{t.name}</h3><div className="small muted">{t.description}</div></div>
            <div className="small muted">Formats: {t.formats.join(', ')}</div>
          </Link>
        ))}
      </div>
      <h3>Coming soon</h3>
      <div className="grid g4">
        {COMING_SOON.map(c => <div className="card toolcard muted-card" key={c.name}><span className="badge soon">{c.phase}</span><strong style={{ color: 'var(--navy)' }}>{c.name}</strong><div className="small muted">{c.note}</div></div>)}
      </div>
    </div>
  )
}
