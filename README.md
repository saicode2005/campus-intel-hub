# SVCE Placement Intelligence Hub — Phase 1 (UI only)

- **College:** Sri Venkateswara College of Engineering (SVCE)
- **Phase 1:** UI-only. All data comes from a hardcoded seed at
  `src/data/seedCompanies.ts`. No Supabase, no database, no auth.
- **Public:** Every route is reachable without login. There is no `/login`,
  no `ProtectedRoute`, no logout button, and no college logo asset.
- **Phase 2:** The normalizers in `src/lib/companyData.ts` accept the same
  raw JSON shapes (`short_json`, `full_json`, `skill_levels`) that will
  come from Supabase later — swap the data source in a single file.

## Routes

- `/` — Company grid (search, filters, cards).
- `/company` — Redirects to `/company/intelligence`.
- `/company/intelligence` — 22-section company intelligence dashboard.
- `/company/skills` — Skill Intelligence with 10-level roadmaps.

Selected company is persisted in `localStorage` under `selected-company`
so both `/company/*` routes survive a browser refresh.

## Env

- `VITE_LOGO_DEV_PUBLISHABLE_KEY` (optional) — enables logo.dev sourcing;
  otherwise falls back to Clearbit, then the seed `logo_url`, then an
  initial-letter avatar.
