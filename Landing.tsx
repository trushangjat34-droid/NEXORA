import { Link } from 'react-router-dom'
import { Icon } from '../ui/Icon'
import { Logo, ToolIcon } from '../ui/common'
import { COMING_SOON, TOOLS } from '../registry/tools'
import { isLoggedIn } from '../storage/auth'

const PROBLEMS = [
  ['Repetitive spreadsheet work', 'Cleaning, de-duplicating and reshaping the same kinds of files again and again.'],
  ['Slow document handling', 'Reading long PDFs and contracts just to find the few details that matter.'],
  ['Time lost on writing', 'Drafting emails, reports and letters from a blank page every time.']
]
const STEPS = [
  ['Upload your file', 'Drop in a spreadsheet, PDF or document. It stays in your browser.'],
  ['Choose a task', 'Pick what you need, such as removing duplicates or summarising.'],
  ['Describe it simply', 'Write what you want in plain English. Examples are provided.'],
  ['Review the result', 'Preview the outcome before anything is saved or downloaded.'],
  ['Download', 'Export in a format you can use, such as Excel, CSV, PDF or Word.']
]

export function Landing() {
  const cta = isLoggedIn() ? '/app' : '/auth'
  return (
    <div>
      <div className="hero">
        <nav className="l-nav" aria-label="Site">
          <Logo kind="wordmark" />
          <div className="links"><a href="#problems">Why NEXORA</a><a href="#tools">Tools</a><a href="#how">How it works</a><a href="#privacy">Privacy</a></div>
          <div className="spacer" />
          <Link className="btn btn-secondary btn-sm" to={cta}>{isLoggedIn() ? 'Open workspace' : 'Sign in'}</Link>
        </nav>
        <div className="hero-in">
          <div>
            <span className="badge"><Icon name="spark" size={14} /> Local-first productivity workspace</span>
            <h1 style={{ marginTop: 16 }}>The Next Era of <span className="grad-text">Work.</span></h1>
            <p className="lead">NEXORA brings your everyday office tasks into one workspace: spreadsheets, documents, email and reports. Upload a file, say what you need in plain English, and review the result.</p>
            <div className="row wrap">
              <Link className="btn btn-cta btn-lg" to={cta}>Get started <Icon name="arrow" size={18} /></Link>
              <a className="btn btn-secondary btn-lg" href="#tools">See the tools</a>
            </div>
            <p className="small muted" style={{ marginTop: 16 }}>No tracking. No analytics. Your files are kept on your own device.</p>
          </div>
          <div className="preview" aria-label="Illustration of the NEXORA workspace">
            <div className="bar"><i /><i /><i /></div>
            <div className="ask" style={{ padding: 16 }}>
              <strong style={{ color: 'var(--navy)' }}>What work do you want to complete today?</strong>
              <div className="input" style={{ color: 'var(--muted)' }}>Remove duplicate rows from my sales file</div>
            </div>
            <div className="grid g3" style={{ marginTop: 12 }}>
              {TOOLS.slice(0, 3).map(t => (
                <div key={t.id} className="card flat" style={{ padding: 12 }}><ToolIcon tool={t} size={18} /><div className="small" style={{ marginTop: 8, fontWeight: 600, color: 'var(--navy)' }}>{t.name}</div></div>
              ))}
            </div>
            <p className="small muted center" style={{ margin: '10px 0 0' }}>Illustration of the interface</p>
          </div>
        </div>
      </div>

      <section className="section" id="problems">
        <h2 className="center">Less repetitive work. More time for real work.</h2>
        <p className="muted center" style={{ maxWidth: 640, margin: '0 auto 32px' }}>NEXORA is built around the tasks that quietly use up a working day.</p>
        <div className="grid g3">
          {PROBLEMS.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p className="muted" style={{ margin: 0 }}>{d}</p></div>)}
        </div>
      </section>

      <div className="section alt" id="tools"><div className="in" style={{ padding: '64px 32px' }}>
        <h2 className="center">Six tools, one workspace</h2>
        <p className="muted center" style={{ maxWidth: 640, margin: '0 auto 32px' }}>Each tool has its own space for uploading, instructions, results and downloads. Tools are being released in stages.</p>
        <div className="grid g3">
          {TOOLS.map(t => (
            <div className="card" key={t.id}>
              <div className="row"><ToolIcon tool={t} /><span className="badge soon">Arrives in {t.availableIn}</span></div>
              <h3 style={{ marginTop: 12 }}>{t.name}</h3><p className="muted" style={{ margin: 0 }}>{t.short}.</p>
            </div>
          ))}
        </div>
        <p className="small muted center" style={{ marginTop: 20 }}>Planned next: {COMING_SOON.map(c => c.name).join(', ')}.</p>
      </div></div>

      <section className="section" id="how">
        <h2 className="center">How it works</h2>
        <div className="grid g4 steps" style={{ marginTop: 32, gridTemplateColumns: 'repeat(5,minmax(0,1fr))' }}>
          {STEPS.map(([t, d]) => <div className="step" key={t}><h4>{t}</h4><p className="small muted">{d}</p></div>)}
        </div>
      </section>

      <div className="section alt" id="privacy"><div className="in" style={{ padding: '64px 32px' }}>
        <div className="grid g2" style={{ alignItems: 'center' }}>
          <div>
            <h2>Built for confidential work</h2>
            <p className="muted">Company files can be sensitive, so NEXORA is designed to keep them on your device.</p>
          </div>
          <div className="grid" style={{ gap: 12 }}>
            {[['shield', 'Local-first', 'Files are stored in your browser, not on a NEXORA server.'], ['wifioff', 'Works offline', 'After the first visit, the app opens without a connection.'], ['lock', 'No tracking', 'No analytics, no third-party scripts, no remote fonts.'], ['trash', 'You are in control', 'Delete any file, or everything, whenever you like.']].map(([i, t, d]) => (
              <div className="row" key={t} style={{ alignItems: 'flex-start' }}><span className="tile blue"><Icon name={i} /></span><div><strong style={{ color: 'var(--navy)' }}>{t}</strong><div className="small muted">{d}</div></div></div>
            ))}
          </div>
        </div>
      </div></div>

      <section className="section center">
        <h2>Ready to try the next era of work?</h2>
        <p className="muted">Create a private workspace on this device in under a minute.</p>
        <Link className="btn btn-cta btn-lg" to={cta}>Get started <Icon name="arrow" size={18} /></Link>
      </section>
      <footer className="footer">NEXORA · The Next Era of Work · Version 1.0 (app shell)</footer>
    </div>
  )
}
