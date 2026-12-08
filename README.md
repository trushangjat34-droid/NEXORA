# NEXORA — The Next Era of Work

**Version 1.0 · Stage 0–1: Foundation, brand and app shell**

A local-first productivity workspace. Runs in any modern browser, hosted as a static site on Vercel.
No server, no database, no analytics. Everything you save stays in your browser (IndexedDB).

## What works in V1
- Landing page, create-workspace / sign-in (single user per device; password stored as a salted PBKDF2 hash)
- Dashboard with a real keyword router ("What work do you want to complete today?")
- Six tool workspaces (Excel & Data, Documents & PDF, Mail, Reports, Data Extraction, Writing)
  with real file upload to local storage, task choice, instruction box, saved instructions and templates
- My Workspace, My History, My Templates, Settings, Help
- Installable PWA with offline app shell, online/offline indicator
- Strict Content-Security-Policy: the app cannot contact other websites
- Fonts and assets are self-hosted. No CDNs.

## What does NOT work yet (clearly labelled in the app)
Processing. "Run task" is disabled in every tool until its version ships. No fake results are shown.
Stored files are not yet encrypted (planned).

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview
```

## Deploy
1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repo. Framework preset: **Vite**. Build: `npm run build`, output: `dist`.
3. Deploy. `vercel.json` already contains the SPA rewrites and security headers.

Supabase is intentionally **not used**: the product requirement is local-first, no external data services.

## Structure
```
src/
  app/        routing and layout shell
  ui/         shared components and icons
  pages/      one file per screen
  registry/   tool manifests (add a tool = add a manifest entry)
  storage/    IndexedDB (Dexie) and local auth
  lib/        hooks, download helper
public/brand/ logo variants cut from the supplied files
```

## Roadmap
| Version | Scope |
|---|---|
| **V1** | Foundation, brand, app shell (this release) |
| V2 | Excel & Data Solver: real, deterministic local processing, xlsx/csv export |
| V3 | Local AI: model manager, runtime, smarter task routing |
| V4 | Documents & PDF, Writing, Mail |
| V5 | Report Generator (PDF/Word/Excel export) |
| V6 | Data Extraction (OCR, validation) |
| V7 | Hardening: encryption at rest, backup/restore, accessibility, performance |
| V8+ | Phase 2 and 3 tools |
