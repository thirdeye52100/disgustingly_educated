# The Daily Reps — Editorial Study Desk (v1.0)

An interactive, offline-first, 7-pill study desk web application designed to replace passive scrolling with rigorous, high-retention daily study across **GRC**, **Route 188 Creative Writing**, **French**, **Full-Text Literature & Book Tracking**, **Accounting & LLC Tax**, **Lexicon & 42+13 Color Vault**, and **Soulaan Fashion School Studio**.

## Core Anti-Fluff Rules & State Machine
- **Gate 1 (GRC First):** Pills 2–7 remain soft-locked until today’s GRC comprehension check passes (`>= 80%`)—or until an explicit **Emergency Carry-Over Override** is logged, pinning GRC with a `CARRY-OVER` badge.
- **Carry-Over Persistence:** Unfinished or overridden sessions never vanish at midnight; they remain pinned until completed.
- **Alternating Reading & Story Lock:** Alternates Book Tracker and Short Story Reader modes every other day, locking the active Short Story across days until all comprehension checks and the Route 188 craft reflection are completed.
- **Friday Synthesis Quiz:** Dynamically compiles recall questions exclusively from items marked `completed` during the current week and clears from the daily desk once passed.
- **Streak & Minimum Viable Day Shield:** `>= 5` completed reps in a calendar day increments the full streak; completing the **Core Trio** (`GRC` + `Writing` + `French`) activates the Minimum Viable Day Shield.
- **Namespaced Local Portability:** All data persists strictly under `daily_reps_v1_*` in `localStorage`, paired with instant **JSON Snapshot Export/Restore** and **CSV Study Ledger Export** in the header for restricted work browsers without cloud sign-ins.

## Local Development & Static Deployment

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build static bundle into dist/
```

### Deploying to Cloudflare Pages or GitHub Pages
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- Configured with relative asset paths (`base: './'` in `vite.config.ts`) and a PWA manifest + offline service worker (`public/manifest.webmanifest`, `public/sw.js`) so the static `dist/` folder works identically on Cloudflare Pages root domains and GitHub Pages repository subpaths.
