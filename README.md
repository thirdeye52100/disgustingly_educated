# The Daily Reps — Editorial Study Desk (v1.0)

An interactive, offline-first, 7-pill study desk web application designed to replace passive scrolling with rigorous, high-retention daily study across **GRC**, **Route 188 Creative Writing**, **French**, **Full-Text Literature & Book Tracking**, **Accounting & LLC Tax**, **Lexicon & 42+13 Color Vault**, and **Soulaan Fashion School Studio**.

## Core Anti-Fluff Rules & State Machine
- **Free Pill Switching:** All seven pills (01–07) are always open—GRC no longer gates or soft-locks the others. Pills 02–07 show a compact, optional **GRC status chip** (passed today with score / not yet today / `CARRY-OVER`) with a shortcut back to Pill 01 and an optional "Pin as carry-over" action.
- **Strict GRC Sequencing (inside Pill 01 only):** Bootcamp Session N+1 stays locked until Session N passes its retention check (`>= 80%`). Only a passing score logs the GRC rep, clears GRC carry-over, and counts toward the streak, Core Trio shield, and Friday Synthesis pool.
- **Carry-Over Persistence:** Unfinished or deferred sessions never vanish at midnight; they remain pinned with a `CARRY-OVER` badge until completed.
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
