// Restores the NEXORA folder structure if the files were uploaded to GitHub flat.
// Safe to run repeatedly: does nothing when src/ already exists.
import { existsSync, mkdirSync, renameSync } from 'node:fs'
import { dirname } from 'node:path'

if (existsSync('src/main.tsx')) process.exit(0)

const MAP = {
  'src/': ['main.tsx', 'styles.css'],
  'src/app/': ['App.tsx', 'Shell.tsx'],
  'src/pages/': ['Landing.tsx', 'Auth.tsx', 'Dashboard.tsx', 'Tools.tsx', 'ToolWorkspace.tsx', 'Workspace.tsx', 'History.tsx', 'Templates.tsx', 'Settings.tsx', 'Help.tsx'],
  'src/ui/': ['Icon.tsx', 'common.tsx'],
  'src/lib/': ['hooks.tsx', 'download.ts'],
  'src/registry/': ['tools.ts'],
  'src/storage/': ['db.ts', 'auth.ts'],
  'public/': ['favicon.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'],
  'public/brand/': ['nexora-wordmark.png', 'nexora-mark.png', 'nexora-lockup.png']
}

let moved = 0, missing = []
for (const [dir, files] of Object.entries(MAP)) {
  for (const f of files) {
    if (!existsSync(f)) { missing.push(dir + f); continue }
    mkdirSync(dirname(dir + f), { recursive: true })
    renameSync(f, dir + f); moved++
  }
}
console.log(`setup: moved ${moved} files into folders.`)
if (missing.length) { console.error('setup: missing files:\n  ' + missing.join('\n  ')); process.exit(1) }
