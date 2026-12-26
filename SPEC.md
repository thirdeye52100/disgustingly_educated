# DAILY REPS — Product & Engineering Specification (v1.0)

## 1. Product Vision & Anti-Fluff Philosophy
**Daily Reps** is an interactive, pill-module web application (PWA-ready) designed to replace doomscrolling with rigorous, high-retention daily study across governance/risk/compliance (GRC), creative writing, French, literature, accounting/finance, advanced vocabulary, color theory, and textile/fashion design.

### Core Anti-Fluff Constraints
1. **Retention Over Passive Collection:** No lesson, chapter, or module can be marked "Complete" until the user passes an inline comprehension or recall check.
2. **Low-Energy Floor vs. Full-Stack Ceiling:**
   - **Core Trio (Mandatory Daily Floor):** **GRC** (Gate 1) · **Writing** · **French**.
   - **First Expansion:** **Reading** (Book Tracker alternating every other day with full-text Short Stories).
   - **Deep-Desk / Full Stack:** **Accounting** · **Word & Color Vault** · **Soulaan Fashion School**.
   - **Drawer / Archive (Non-Gate):** Brain Games (Sudoku, Chess tactics, Word/Anagram, Typing), Past Oct–Dec Logged Archive, and the "Parking Lot" idea dump.
3. **Strict Isolation from Soulaan Fashion School:**
   - Distinct repo/folder (`daily-reps`), distinct visual identity, and namespaced storage keys (`daily_reps_v1_*`).

---

## 2. Visual & Aesthetic Direction ("Editorial Study Desk")
- **Visual Identity:** Tactile, high-contrast private library & study desk—intentionally distinct from `soulaan-fashion-school`.
- **Color Tokens:**
  - `--bg-canvas`: `#F7F3EB` (Warm Parchment)
  - `--bg-surface`: `#EFE8DA` (Cream Card)
  - `--bg-header`: `#231715` (Deep Espresso)
  - `--accent-burgundy`: `#7D1226` (Primary Action / Active Pill Border)
  - `--accent-gold`: `#C59B27` (Mastery / Highlights / Streak)
  - `--accent-magenta`: `#B8296B` (Secondary Highlight / Interactive Focus)
  - `--text-primary`: `#1F1816`
  - `--text-muted`: `#635650`
- **Typography:** Editorial serif headings (e.g., `Cormorant Garamond` or `Playfair Display`) paired with clean sans-serif UI/body (`Inter` or `Plus Jakarta Sans`) and monospace (`JetBrains Mono`) for hex codes, ledger entries, and GRC control IDs.
- **Responsive & Offline-First:**
  - Desktop/Tablet: Horizontal pill bar with completion badges, streak counter, and split-pane study/annotation workspace.
  - Mobile (Phone/Transit): Swipeable top pill bar, single-column flashcard/quiz cards, Web Speech API read-aloud triggers, and PWA manifest (`Add to Home Screen`).

---

## 3. Core Rules & State Machine
1. **Gate 1 (GRC First):** Pills after `GRC` display a soft lock badge until today's GRC session check passes (includes an explicit "Emergency Carry-Over Override" button that logs a carry-over flag rather than silently bypassing).
2. **Carry-Over Persistence:** Unfinished lessons never vanish at midnight. They stay pinned with a `CARRY-OVER` pill badge until completed.
3. **Reading Alternation & Lock Rule:**
   - Alternates `Books` mode and `Short Story` mode every other day.
   - **Story Lock:** When in `Short Story` mode, the active story **remains locked as the current story** across days until all comprehension questions are answered correctly.
4. **Friday Synthesis Quiz:** Dynamically compiles questions *only* from items marked `completed` during the current week (Mon–Thu) and clears from the daily view once passed.
5. **Streak Logic:** Completing `>= 5` total reps in a calendar day increments the streak; completing the `Core Trio` (3 reps) preserves a "Minimum Viable Day" shield without breaking momentum.
6. **FSU MFA Gate Removed:** `Writing` focuses directly on *Route 188* (1998 South Georgia-to-Texas road-trip romance following Janie & Oliver) and active novel/screenplay scenes without MFA application deadlines.

---

## 4. Module Specifications

### Pill 1: GRC (Gate 1 + In-Pill Tutor)
- **Curriculum Path:** Ordered 14-module bootcamp (`ISC2 CC` -> `Security+` / `CISA` / `CRISC`). Does not inject unrelated topics.
- **UI Components:**
  - Structured lesson cards with Control Mapping & Policy Lifecycle diagrams.
  - **In-Pill Tutor Drawer:** Contextual Q&A / Socratic hint box (supports offline rule-based hints + optional API key hook).
  - **Terms Bank & Module Quiz:** Must score >= 80% to unlock next session.

### Pill 2: Writing (Core Trio)
- **Active Tracks:** *Route 188* (Screenplay & Novel), *Weekly Craft/Scene Prompt*, and *Imported Reading Excerpts*.
- **UI Components:** Distraction-free drafting editor with word count, scene beat checklist, and one-click import of annotated quotes from the Reading pill.

### Pill 3: French (Core Trio)
- **Curriculum:** Ordered progression (`être`, `avoir`, `-er` verbs, gender/articles, café/conversational phrasing, negation `ne...pas`, numbers lab).
- **UI Components:** Browser `speechSynthesis` (`fr-FR`) read-aloud buttons, fill-in-the-blank conjugation drills, and spaced-repetition flashcard deck.

### Pill 4: Reading (Alternating Books & Full-Text Short Stories)
- **Book Tracker Mode:** Current book title, author, chapter/page checkpoint, key takeaway log, and 1 self-test recall question.
- **Full-Text Short Story Reader Mode:**
  - Renders complete public-domain story text directly inside the pill (no external links required).
  - Font size controls (`A-` / `A+`) and **Print View** (`Print Clean` or `Print with Margin Notes` via `@media print` stylesheet).
  - **Comprehension Gate:** Multiple-choice + short-answer craft reflection required to unlock the next story.
  - **One-Click Export:** `"Send Excerpt & Notes to Route 188"` pushes selected highlights directly into the Writing pill's inspiration drawer.

### Pill 5: Accounting & Finance (Practitioner Refresher + In-Pill Tutor)
- **Focus:** Re-introducing core accounting, economics, and tax mechanics tailored to an Accounting/Economics/Finance graduate refreshing practitioner fluency.
- **Modules:** Debits/Credits & Trial Balance -> Accruals & Adjusting Entries -> Financial Statement Analysis & Ratios -> Reconciliations & Internal Controls (bridges to GRC SOX/IT Audit) -> LLC/Personal Tax & Estimated Quarterly Mechanics.
- **UI Components:** Interactive T-account / journal entry builders, mini-case quizzes, unit tests, and an **In-Pill Accounting Tutor** drawer.

### Pill 6: Word & Color Vault
- **Daily Word:** Pronunciation guide, audio button, etymology/root breakdown, full word family (`noun`, `verb`, `adjective`, `adverb`), usage examples, and a required user-written sentence check.
- **Color Vault:**
  - Pre-seeded with **42 saved palette colors** (with hex, Spanish, French, Japanese romanization, and date added) + **13 unbanked backlog colors** queued for hex verification and graduation.
  - Interactive blind swatch recall game & contrast/harmony pairing preview.

### Pill 7: Soulaan Fashion School Studio
- **Structure:** Heritage designer spotlight + deep fabric/weave history & technical specs + studio design assignment input (notes, silhouette/fabric tags, reference upload) archived to a local portfolio log.

### Global Built-In Annotation Engine
- Available inside **Reading**, **GRC**, **Accounting**, **Writing**, and **Soulaan Fashion School**.
- Selecting text opens a floating toolbar (`Highlight: Gold | Burgundy | Magenta` + `Add Margin Note` + `Tag: Craft | Route 188 | Control | Tax | Vocab`).
- All annotations persist in `localStorage` under `daily_reps_v1_annotations` and appear in a filterable Margin Notes drawer.

---

## 5. Storage, Portability & Zero-Install Deployment
- **Storage Engine:** `localStorage` (`daily_reps_v1_*`) with an instant **Export Backup (JSON/CSV)** and **Import Backup** modal in the header so work computers with restricted cloud logins never lose progress.
- **Hosting:** Static build (`Vite + React + Tailwind CSS`) deployed to **Cloudflare Pages** or **GitHub Pages** (zero Netlify dependency).

---

## 6. Antigravity Execution Prompt (Copy/Paste into Fresh Workspace)
1. Create a new folder `daily-reps` and open **only** that folder in Antigravity.
2. Save `SPEC.md` and `seedData.json` in the project root.
3. Run this prompt in a **brand-new agent session**:
   > "Read `SPEC.md` and `seedData.json`. Scaffold a clean, responsive Vite + React + Tailwind CSS web application (with PWA manifest and print stylesheet) implementing the Editorial Study Desk aesthetic, the Core Trio gating rules, the in-pill tutors for GRC and Accounting, the alternating Book/Short-Story reader with inline text highlighting and margin annotations, the 42+13 Color Vault, and JSON/CSV export/import. Keep all storage keys under `daily_reps_v1_`."