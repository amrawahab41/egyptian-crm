# Egyptian Real-Estate CRM — Browser Full-Stack Simulation

Enterprise CRM for Egyptian real estate, running entirely in the browser as a realistic
Full-Stack simulation (UI + simulated backend + database + jobs + RBAC + audit).
HTML5 + CSS3 + ES6 Modules only. No build step, no Node, no Google Apps Script, no paid services.
Deployable on GitHub Pages / Cloudflare Pages / Netlify Free / localhost.

## Source of truth
`source/Compliance_Matrix_Enhanced_FINAL_v13.xlsx` (Google Drive). All 666 requirements, fields, statuses,
transitions, and formulas are taken from it. Conflicts are resolved in favor of the Excel and logged in
the in-app QC-Report and `docs/`.

## Run locally
ES Modules and OAuth do **not** work from `file://`. Serve over HTTP:

```bash
cd crm-real-estate
python3 -m http.server 8080
# open http://localhost:8080
```

Any static server works (npx serve, etc.). Origin must be registered in Google Cloud if using Sheets sync.

## Deploy
Push the repository root to GitHub Pages / Cloudflare Pages / Netlify. No build command needed.
Set the published origin in Google Cloud OAuth (Authorized JavaScript Origins) for Sheets sync.

## Architecture
UI → State (store/event-bus) → simulated Backend (api/router, services, jobs, middleware)
→ Data (repository, query-engine) → Storage (IndexedDB primary, memory for tests, Sheets sync target).

Local-First: IndexedDB is the operational DB for 10k+ records. Google Sheets is storage/sync only
via Outbox Queue + Snapshot. Modes: Demo / Local-only / Sheets-Sync (switch in Settings, no data loss).

## Modes
- Demo Mode: IndexedDB + Seed Data, identical code (no separate Demo code).
- Local-only: IndexedDB only.
- Sheets-Sync: IndexedDB + Google Sheets (OAuth via Google Identity Services).

## Security disclaimer
In-browser RBAC is a "Simulation of Governance", not real security. Anyone can edit code or the sheet.
Real access control = sharing the Spreadsheet with specific users only.

## Phases
P0 (this): file tree + README + ER + Sheets schema.
P1 Core … P9 QC/Traceability. Each phase ends with `NEXT: Phase X`.

## Performance budgets (measured in tests.html)
List 10k <150ms · instant search <60ms · compound filter <100ms · full seed <15s ·
Lead→Contract tx <400ms · Dashboard <800ms.

## Files
See `docs/FILE_TREE.md`.
