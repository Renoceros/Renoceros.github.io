# Software Design Description (SDD)
> **Project:** `Renoceros.github.io — The Technical Monograph` | **Version:** `1.0-BASELINED` | **Status:** `BASELINED`

---

## 1. Design Viewpoints & System Context

### 1.1 Context Diagram
```text
[Browser Client] ---> [Static HTML (index.html, art.html, projects/*.html)]
                             |
                             +---> [Modular CSS (styles/tokens.css, layout.css, hero.css, index-table.css, sections.css, spreads.css)]
                             +---> [Interaction Scripts (js/monograph.js, js/atelier.js)]
                             +---> [Static Media & CV Assets (assets/*)]
```

### 1.2 Architectural Pattern & Constraints
- **Architecture Style:** Zero-framework static multipage document architecture built on native CSS Grid (`D-003`, `D-004`).
- **Concurrency Model:** Single-threaded browser DOM event loop with passive listeners and `<= 250ms` CSS transitions (`D-005`).
- **File / Module Budgets:** Strict `< 300 LOC` limit per HTML, CSS, and JS source file (`D-009`).
- **Framework Policy:** Zero Bootstrap 5 or Material Symbols CDNs; Google Fonts CDN only (`D-002`, `D-003`).

---

## 2. Decomposition View (Components & Ownership)

| Component / Module | File Path | Single Responsibility | Satisfies (`REQ-XXX`) | Owner |
| :--- | :--- | :--- | :--- | :--- |
| **Design Tokens** | `styles/tokens.css` | Define `--bg`, `--bg-hover`, `--ink`, `--ink-muted`, `--rule`, `--accent-seal`, fonts, and reset | `REQ-001`–`REQ-005`, `REQ-018`–`REQ-020` | `Maintainer` |
| **Swiss Grid & Layout** | `styles/layout.css`, `styles/hero.css` | Define 12-column asymmetric CSS Grid, masthead, hero, and footer | `REQ-006`–`REQ-010`, `REQ-016` | `Maintainer` |
| **Index & Sections** | `styles/index-table.css`, `styles/sections.css` | Style Selected Works index, hover preview, Academy, Invariants, and portraits | `REQ-011`–`REQ-013`, `REQ-015` | `Maintainer` |
| **Spread & Drawer Styles** | `styles/spreads.css`, `styles/drawer.css`, `styles/rooms.css` | Style spreads, drawer, monochrome room shifts, textile scrims, and garment tags | `REQ-014`, `REQ-021`, `REQ-022`, `REQ-025`, `REQ-026`, `REQ-028` | `Maintainer` |
| **Monograph Entry** | `index.html` | Render masthead, hero, threshold photo, Selected Works, Academy, Invariants, Profile, and drawer | `REQ-007`–`REQ-016`, `REQ-020`, `REQ-022`–`REQ-028` | `Maintainer` |
| **Case Study Spreads** | `projects/*.html` | Render dedicated technical spreads with specs bar, `65ch` prose, and captioned figures | `REQ-014` | `Maintainer` |
| **Atelier Catalog** | `art.html` | Render 12-column archival plate grid/stream (`PL. 01`–`PL. 10`) and `<dialog>` reader | `REQ-021`, `REQ-025` | `Maintainer` |
| **WebGL Textile Veil** | `js/textile-veil.js` | Render translucent S=0 fluted-glass and woven textile threshold shader with reduced-motion fallback | `REQ-027` | `Maintainer` |
| **Folio Data & Drawer** | `js/folio-data.js`, `js/folio-drawer.js` | Store case study metadata and drive the Split Folio Drawer with `#folio=` sync | `REQ-022` | `Maintainer` |
| **Monograph Script** | `js/monograph.js` | Drive filters, sort, multi-figure preview, scroll progress rule, and shortcuts | `REQ-013`, `REQ-017`, `REQ-023`, `REQ-024` | `Maintainer` |
| **Atelier Script** | `js/atelier.js` | Toggle `Grid`/`Stream` layout and drive `Prev`/`Next` keyboard `<dialog>` inspection | `REQ-021`, `REQ-025` | `Maintainer` |

---

## 3. Design Token & Typography Contract

### 3.1 Color Tokens (Locked Baseline — `D-001`)
| CSS Custom Property | Locked Value | Usage Rule |
| :--- | :--- | :--- |
| `--bg` | `#F7F7F5` | Primary archival paper canvas |
| `--bg-hover` | `#F0F0EE` | Subtle index row and cell hover tint |
| `--ink` | `#0A0A0A` | Primary headlines, prose, and active borders |
| `--ink-muted` | `#525252` | Secondary metadata, dates, and figure captions |
| `--rule` | `#D4D4D4` | `1px solid` structural dividers |
| `--accent-seal` | `#22461E` | Wordmark, `icon.svg`, `6px` status dot, active underline, `1px` focus ring |

### 3.2 Typography Contract (Locked Baseline — `D-002`)
- **Serif Display:** `'Instrument Serif', Georgia, serif`, tracking `-0.02em` to `-0.03em`.
- **Sans Body:** `'Inter', -apple-system, BlinkMacSystemFont, sans-serif`, `text-align: left`, ragged-right.
- **Monospace Metadata:** `'JetBrains Mono', ui-monospace, Menlo, monospace`, `font-variant-numeric: tabular-nums`.

---

## 4. Interface & Layout Contracts

### 4.1 12-Column Swiss Grid Skeleton
- **Desktop (`>= 960px`):** `grid-template-columns: repeat(12, minmax(0, 1fr))` with broadsheet outer padding (`clamp(1.25rem, 4vw, 4rem)`).
- **Hero Colophon:** Statement spans columns `1 / 9`; monospace status/location/CV block spans columns `10 / 13`.
- **Selected Works Table:** Full-width 12-column grid rows (`01` col `1`, `Title` cols `2 / 7`, `Domain / Platform` cols `7 / 11`, `Year` col `11`, `↗` col `12`) with right-anchored grayscale thumbnail preview stage on desktop hover.
- **Case Study Spread:** Header specs bar (`Role`, `Stack`, `Year`, `Platform`) across 12 columns; prose measure capped at `max-width: 65ch`; figures aligned on grid columns with `Fig. 01` captions.

### 4.2 Legacy Path Deprecations (Executed)
| Legacy Construct | Legacy File | Action | Decision Flag |
| :--- | :--- | :--- | :--- |
| Bootstrap 5.3.3 CDN CSS & JS | `index.html`, `art.html` | Remove external framework; use native CSS Grid | `D-003` |
| Monolithic stylesheets & scripts | `style.css`, `art.css`, `script.js`, `art.js` | Replace with `< 300 LOC` files in `styles/` and `js/` | `D-009` |
| Macroblock canvas & physics | `datamosh.js`, `#repelLogo`, scroll parallax | Delete `datamosh.js` and spring/parallax handlers | `D-005` |
| Duplicate crawler file | `robot.txt` | Delete `robot.txt`; retain `robots.txt` | `D-009` |

---

## 5. Dependency, Security & Naming Boundary
- **CSS Naming Contract:** Semantic kebab-case classes (`masthead`, `index-row`, `specs-bar`, `fig-caption`) and CSS custom properties (`--ink`, `--rule`).
- **JS Naming Contract:** `lowerCamelCase` for variables and functions; `UPPER_SNAKE_CASE` for constants.
- **Third-Party Packages:** Google Fonts CDN CSS only; zero npm runtime dependencies or JS libraries.
- **Secret Handling:** Static client-side site; store zero API keys, tokens, or private data in repository files.

---

## 6. Design Sign-Off Checklist
- [x] Every `REQ-XXX` in [01_SRS.md](01_SRS.md) maps to a module in Section `2`.
- [x] Zero duplicate "sister" style or script paths exist after legacy cleanup.
- [x] All `D-001` through `D-009` decisions are finalized in [08_DECISION_LOG.md](08_DECISION_LOG.md).
