# Project Decision Log (`D-XXX` Register)
> **Purpose:** Single registry of open `[UNDECIDED -> D-XXX]` questions and finalized team decisions (`ADR` / `D-XXX`).  
> **Project:** `Renoceros.github.io — The Technical Monograph` | **Last Updated:** `2026-12-23`

---

## 1. Open Decisions Queue (Requires Team / User Input)

*(All baseline decisions resolved. New questions append sequentially starting at `D-010`.)*

---

## 2. Decided Log (Immutable Architecture & Product Decisions)

### `D-001` — Light-Only Archival Paper Polarity & Hex Tokens
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.1`, `02_SDD §3.1`
- **Context:** The Technical Monograph specification defines light archival tokens and forbids dual decorative theming.
- **Decision:** The site SHALL enforce light-only polarity with `--bg: #F7F7F5`, `--bg-hover: #F0F0EE`, `--ink: #0A0A0A`, `--ink-muted: #525252`, `--rule: #D4D4D4`, and `--accent-seal: #22461E`.
- **Consequences:** Remove `data-theme="dark"`, theme toggle controls, and `localStorage` theme persistence.

### `D-002` — Editorial Typography Trio & CDN Delivery
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §2.2`, `02_SDD §3.2`
- **Context:** Display headlines, body copy, and tabular metadata require distinct typographic roles.
- **Decision:** The site SHALL load `Instrument Serif`, `Inter`, and `JetBrains Mono` from Google Fonts CDN with system fallbacks.
- **Consequences:** Enable `font-variant-numeric: tabular-nums` on all index numerals, years, and technical specs.

### `D-003` — Pure CSS Grid Without Bootstrap 5
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.3`, `02_SDD §4.2`
- **Context:** Bootstrap 5 introduces unused bundle weight, rounded component defaults, and conflicting grid classes.
- **Decision:** The site SHALL remove Bootstrap 5 and Material Symbols CDNs and implement a pure 12-column CSS Grid.
- **Consequences:** Zero external CSS/JS framework dependencies; navigation and carousels simplify to native CSS Grid and plain typography.

### `D-004` — Dedicated Static Case Study Spreads (`projects/*.html`)
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.1`, `02_SDD §2`
- **Context:** Selected Works rows require both scannable index entries and magazine-style technical spreads.
- **Decision:** Each Selected Works row SHALL link to a dedicated page in `projects/<slug>.html` displaying specs, `65ch` prose, and captioned figures.
- **Consequences:** Create six static HTML spreads (`notover`, `stereopose-6d`, `bettergitgraph`, `ai-tl`, `hapticle`, `reefora`) and register them in `sitemap.xml`.

### `D-005` — Mechanical Motion Only & Removal of Legacy Physics
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.1`, `02_SDD §4.2`
- **Context:** Spring physics, scroll parallax, and canvas tearing violate the quiet editorial motion contract.
- **Decision:** The site SHALL delete `datamosh.js`, cursor repel physics, scroll parallax, and slide-in animations, restricting motion to `150ms–250ms` `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Consequences:** All transitions honor `prefers-reduced-motion: reduce` with immediate state changes.

### `D-006` — Atelier Redesign as Swiss Archival Plate Catalog
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.1`, `02_SDD §2`
- **Context:** The 3D circular wheel in `art.html` used `14px` radii, shadows, and wheel scroll-jacking.
- **Decision:** `art.html` SHALL render a 12-column Swiss archival plate catalog (`PL. 01`–`PL. 10`) with `0px` radius, `1px` hairline frames, and progressive full-resolution loading.
- **Consequences:** Replace `art.css` and `art.js` with `styles/monograph.css` and `js/atelier.js`.

### `D-007` — Masthead Printer's Seal & Navigation Scope
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.1`, `02_SDD §2`
- **Context:** The masthead requires `#22461E` authorship anchoring and at most four plain-text links.
- **Decision:** The masthead SHALL display `icon.svg` + `Renoceros.` in `#22461E` on the left and `Index`, `Academy`, `Atelier`, and `About` on the right.
- **Consequences:** CV download links reside in the hero colophon metadata column and footer colophon.

### `D-008` — Numbered Hairline Monograph Sections for Academy, Invariants, and Profile
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.1`, `02_SDD §4.1`
- **Context:** Existing portfolio sections used glass cards and rounded macOS terminal window chrome.
- **Decision:** `index.html` SHALL render `02 / Apple Developer Academy`, `03 / Architectural Invariants`, and `04 / Profile & Colophon` using `1px` hairline grids without cards or window dots.
- **Consequences:** Preserves all verified portfolio copy while maintaining visual parity across sections.

### `D-009` — Modular `< 300 LOC` Source Files & Repository Hygiene
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.3`, `02_SDD §1.2`
- **Context:** Legacy `index.html`, `style.css`, and `art.js` exceeded 300 LOC, and `robot.txt` duplicated `robots.txt`.
- **Decision:** Split stylesheets and scripts into `< 300 LOC` files under `styles/` and `js/` and delete `robot.txt`.
- **Consequences:** Every HTML, CSS, and JS file remains within the `< 300 LOC` maintainability threshold.

### `D-010` — In-Page Split Folio Drawer Alongside Standalone Spreads
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.1`, `02_SDD §2`
- **Context:** Static page transitions alone felt too print-heavy (20% web) and broke reading continuity in Selected Works.
- **Decision:** Clicking a Selected Works row on `index.html` SHALL open an in-page Split Folio Drawer (`Prev`/`Next`, `Esc`, `#folio=` hash sync) linking to `projects/<slug>.html` permalinks.
- **Consequences:** Standalone `projects/*.html` pages remain preserved for direct URLs and SEO while interactive browsing stays in context.

### `D-011` — Grounded Editorial Web Instruments
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.1`, `02_SDD §2`
- **Context:** Balancing magazine restraint with web interactivity requires purposeful archival controls without decorative bloat.
- **Decision:** `index.html` SHALL provide Selected Works domain filter tabs, year sorting, multi-figure `[01][02]` preview switching, and a masthead live section/scroll progress indicator.
- **Consequences:** All interactive controls render strictly as plain monospace text with `1px` rules and `#22461E` micro-signals.

### `D-012` — 50/50 Mechanical Motion Calibration
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.1`, `02_SDD §1.2`
- **Context:** Web responsiveness benefits from subtle spatial cues while avoiding spring physics, parallax, or cheap gimmicks.
- **Decision:** Motion SHALL include `220ms cubic-bezier(0.22, 1, 0.36, 1)` drawer/filter transitions, `scaleX` hairline draws, and a passive `1px` scroll progress rule.
- **Consequences:** `prefers-reduced-motion: reduce` disables all non-essential transitions and reveals immediately.

### `D-013` — Atelier Grid / Stream View Toggle & Keyboard Reader
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.1`, `02_SDD §2`
- **Context:** The Atelier plate catalog needed richer web browsing while keeping strict `grayscale(100%)` archival discipline.
- **Decision:** `art.html` SHALL retain `grayscale(100%)` defaults and add a `[ GRID ] / [ STREAM ]` layout toggle plus `Prev`/`Next` controls in the plate `<dialog>`.
- **Consequences:** Visitors can browse plates as a 3-column contact sheet, single-column folio stream, or keyboard-driven plate viewer.

### `D-014` — Spatial Pacing, Sticky Spines & Monochrome Architectural Rooms
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.1`, `02_SDD §4.1`
- **Context:** v2.0 pacing felt cramped like a print article rather than an unhurried architectural exhibition walkthrough.
- **Decision:** `index.html` SHALL sequence five generous S=0 monochrome rooms (`Paper`, `Linen`, `Obsidian`, `Concrete`, `Paper`) with sticky left chapter spines and full-bleed threshold photography.
- **Consequences:** Masthead and body surface tokens transition smoothly across rooms (`420ms`) while maintaining accessible contrast.

### `D-015` — WebGL Translucent Textile & Fluted Glass Transition Veil
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.1`, `02_SDD §2`
- **Context:** Static thresholds lacked the dynamic atmospheric texture of sheer wind-driven textile and architectural glass blocks.
- **Decision:** `js/textile-veil.js` SHALL render a restrained S=0 monochrome WebGL fluted-glass and sheer textile shader on threshold scrims reacting subtly to scroll velocity and pointer input.
- **Consequences:** Zero neon or chromatic distortion; `prefers-reduced-motion: reduce` freezes the shader to a calm architectural stillness.

### `D-016` — Tactful Garment Spec Tags & Curtain Wipe Reveals
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `01_SRS §3.1`, `02_SDD §2`
- **Context:** Connecting monolithic structure with textile craft requires subtle woven specification details without sticker clutter.
- **Decision:** Limit stitched `.garment-tag` labels with `1px dashed` seam dividers and `#22461E` bar-tacks to three specimen anchors, paired with `clip-path` wipe reveals on gallery plates.
- **Consequences:** Preserves editorial restraint while delivering distinct tactile materiality.

### `D-017` — Editor Agent Visual & Video Review Gate
- **Status:** `DECIDED` (`2026-12-23`)
- **Deciders:** `User`, `Architecture`
- **Affected Docs:** `03_TEST_SPEC §1`, `06_VV §3`
- **Context:** Spatial pacing, WebGL veil restraint, and garment-tag tactfulness require multi-frame visual inspection before release.
- **Decision:** Capture rendered frames and a scroll walkthrough video in Safari, submit them to an independent Editor Agent for critique, and iterate on all findings.
- **Consequences:** Release gates on visual sign-off in addition to automated static and HTTP checks.
