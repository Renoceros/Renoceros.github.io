# Software Requirements Specification (SRS)
> **Project:** `Renoceros.github.io — The Technical Monograph` | **Version:** `1.0-BASELINED` | **Status:** `BASELINED`

---

## 1. Introduction

### 1.1 Purpose
- **Product:** Static personal portfolio and technical monograph for Moreno Kristovan (`Renoceros`) hosted on GitHub Pages.
- **Target Release:** `v2.0` Technical Monograph Design System (`D-001` through `D-009` resolved).
- **Decision Flags:** None (all baseline architectural decisions recorded in [08_DECISION_LOG.md](08_DECISION_LOG.md)).

### 1.2 Scope (In vs. Out)
| In Scope | Out of Scope (Deferred) | Decision Flag |
| :--- | :--- | :--- |
| 12-column Swiss editorial grid and CSS token architecture | Server-side rendering or dynamic CMS backend | `D-003` |
| Structured Selected Works index table (`01`–`06`) | Paid telemetry, analytics, or cookie banners | `D-004` |
| Dedicated static case study spreads (`projects/*.html`) | WebGL shaders, 3D tilt cards, or parallax scrolling | `D-004, D-005` |
| Light-only archival paper palette (`#F7F7F5` + `#D4D4D4`) | Dual dark/light polarity toggle | `D-001` |
| Atelier Swiss archival plate catalog (`art.html`) | 3D circular wheel with drop shadows | `D-006` |

### 1.3 Definitions & Approved Terms (Glossary)
- **Monograph:** The primary portfolio publication presenting engineering work, academy leadership, and architectural principles.
- **Masthead:** The single-row top navigation bar anchored above a `1px solid` hairline rule.
- **Colophon:** The hero identity statement and footer archival metadata block.
- **Index Row:** One horizontal entry in the Selected Works table separated by `1px solid` rules.
- **Printer's Seal:** The sole permitted chromatic value (`#22461E`) reserved for authorship marks and micro-signals.
- **Case Study:** The dedicated technical spread in `projects/*.html` documenting one featured system, its stack, and captioned figures.

---

## 2. Overall Description

### 2.1 User Classes & Environments
| User Class | Technical Skill | Primary Goal | Target OS / Hardware |
| :--- | :--- | :--- | :--- |
| **Engineering Recruiter / Lead** | Medium to High | Scan featured systems, verify architecture discipline, download CV | Desktop & Mobile Web |
| **Technical Peer** | High | Inspect system case studies, repositories, and engineering invariants | Desktop & Mobile Web |
| **Site Author (Maintainer)** | High | Update project entries, figures, and CV via static Git commits | macOS / GitHub Pages |

### 2.2 Product Constraints
- **Platform:** Static HTML5, CSS3, and ES6+ JavaScript served over HTTPS via GitHub Pages.
- **Offline Behavior:** All core pages, styles, scripts, and local assets SHALL load without backend APIs.
- **External Dependencies:** Google Fonts CDN (`Instrument Serif`, `Inter`, `JetBrains Mono`) with system font fallbacks (`D-002`).

### 2.3 Assumptions
- `ASM-001`: Modern evergreen browsers support CSS Grid, CSS Custom Properties, `<dialog>`, and `tabular-nums`.
- `ASM-002`: Project preview screenshots in `assets/` remain static 16:10 or rectangular raster assets.

---

## 3. Specific Requirements

### 3.1 Functional Requirements

| ID | Requirement Statement (Active Voice) | Source / Trigger | Verification | Status |
| :--- | :--- | :--- | :--- | :--- |
| `REQ-001` | The stylesheet SHALL define only neutral achromatic tokens and `#22461E` as the sole chromatic value. | Page load | Inspection | `BASELINED` |
| `REQ-002` | The interface SHALL apply `border-radius: 0px` to all containers except optional `6px` status dots. | Page load | Inspection | `BASELINED` |
| `REQ-003` | The interface SHALL exclude `box-shadow`, `backdrop-filter`, blur effects, and color gradients. | Page load | Inspection | `BASELINED` |
| `REQ-004` | The stylesheet SHALL apply `grayscale(100%) contrast(1.04)` to all project images by default. | Page load | Inspection | `BASELINED` |
| `REQ-005` | The interface SHALL exclude rounded tech-stack pills and floating badges over imagery. | Page load | Inspection | `BASELINED` |
| `REQ-006` | The layout SHALL snap all sections to a 12-column asymmetric CSS Grid with `1px` rules. | Viewport resize | Inspection | `BASELINED` |
| `REQ-007` | The masthead SHALL display `icon.svg` and the `Renoceros.` wordmark in `#22461E` on the left edge. | Page load | Inspection | `BASELINED` |
| `REQ-008` | The masthead SHALL display four plain-text navigation links (`Index`, `Academy`, `Atelier`, `About`) without button backgrounds. | Page load | Inspection | `BASELINED` |
| `REQ-009` | The hero section SHALL align the serif colophon statement left across columns 1 to 8. | Page load | Inspection | `BASELINED` |
| `REQ-010` | The hero section SHALL anchor monospace bio metadata and CV download link in columns 10 to 12. | Page load | Inspection | `BASELINED` |
| `REQ-011` | The Selected Works index SHALL display each project row with index, title, domain, year, and arrow. | Page load | Inspection | `BASELINED` |
| `REQ-012` | The Selected Works index SHALL separate adjacent project rows with `1px` horizontal rules. | Page load | Inspection | `BASELINED` |
| `REQ-013` | Each project row SHALL display `#F0F0EE` hover tint and a sharp grayscale preview thumbnail on hover. | Pointer hover | Test | `BASELINED` |
| `REQ-014` | Each case study page SHALL display a specs bar, `65ch` prose measure, and captioned figures. | Row selection | Test | `BASELINED` |
| `REQ-015` | The monograph SHALL present Apple Developer Academy, Invariants, and Profile using `1px` hairline grid rules. | Page scroll | Inspection | `BASELINED` |
| `REQ-016` | The footer SHALL display archival metadata, email link, GitHub link, LinkedIn link, and CV download. | Page load | Inspection | `BASELINED` |
| `REQ-017` | The site SHALL support keyboard shortcuts for primary navigation, Atelier view, and CV download. | Keydown event | Test | `BASELINED` |
| `REQ-018` | The interface SHALL limit transitions to `150ms` to `250ms` using `cubic-bezier(0.22, 1, 0.36, 1)`. | User interaction | Inspection | `BASELINED` |
| `REQ-019` | The interface SHALL disable non-essential motion when `prefers-reduced-motion` equals `reduce`. | Media query | Test | `BASELINED` |
| `REQ-020` | The site SHALL enforce light-only archival paper polarity (`#F7F7F5` canvas, `#D4D4D4` rules). | Page load | Inspection | `BASELINED` |
| `REQ-021` | The Atelier page (`art.html`) SHALL render a 12-column Swiss archival plate grid with `0px` radius. | Navigation to `art.html` | Inspection | `BASELINED` |
| `REQ-022` | Clicking a Selected Works row SHALL open an in-page Split Folio Drawer with `Prev`/`Next` and `Esc` close. | Row click | Test | `BASELINED` |
| `REQ-023` | The Selected Works index SHALL filter rows by domain and sort rows by order or year. | Filter / sort click | Test | `BASELINED` |
| `REQ-024` | The masthead SHALL display a `1px` `#22461E` scroll progress rule and live section indicator. | Page scroll | Test | `BASELINED` |
| `REQ-025` | The Atelier page SHALL toggle between `Grid` and `Stream` views and step plates inside `<dialog>`. | Control click | Test | `BASELINED` |
| `REQ-026` | `index.html` SHALL transition across distinct S=0 monochrome architectural rooms with sticky left spines on desktop. | Page scroll | Inspection | `BASELINED` |
| `REQ-027` | Threshold scrims SHALL render a restrained WebGL monochrome fluted-glass and textile veil reacting gently to scroll. | Page scroll | Demo | `BASELINED` |
| `REQ-028` | Gallery plates SHALL reveal via `clip-path` wipe transitions and limit stitched `.garment-tag` labels to three anchors. | Viewport entry | Inspection | `BASELINED` |

### 3.2 External Interface Requirements
- **User Interfaces:** Responsive 12-column web layout (`>= 320px` mobile to `1440px+` desktop), `1px solid` hairline rules, and `1px` `#22461E` focus outlines.
- **Hardware Interfaces:** N/A (standard browser viewport, pointer, and keyboard inputs).
- **Network / API Interfaces:** Static HTTPS asset requests and Google Fonts stylesheet (`D-002`); local `assets/artwork/manifest.json` fallback in `js/atelier.js`.
- **Storage Interfaces:** None (light-only polarity removes `localStorage` theme storage per `D-001`).

### 3.3 Non-Functional Requirements (Measurable Budgets)
| Attribute | ID | Measurable Target | Status |
| :--- | :--- | :--- | :--- |
| **Performance** | `NFR-001` | Zero third-party CSS/JS UI frameworks (`D-003`); UI transitions `<= 250 ms`. | `BASELINED` |
| **Reliability** | `NFR-002` | All internal links, asset paths, and `assets/Moreno_Kristovan_CV.pdf` resolve with `HTTP 200`. | `BASELINED` |
| **Security & Privacy** | `NFR-003` | Zero analytics scripts, zero tracking cookies, and zero external data collection. | `BASELINED` |
| **Accessibility** | `NFR-004` | Primary ink contrast `>= 10:1`, secondary ink `>= 4.5:1`, visible `1px` `#22461E` focus rings. | `BASELINED` |
| **Maintainability** | `NFR-005` | Every HTML, CSS, and JS source file SHALL remain `< 300 LOC` (`D-009`). | `BASELINED` |

---

## 4. Open Questions & Readiness Gate
- [x] Resolve all open `[UNDECIDED -> D-001]` through `[UNDECIDED -> D-009]` items in [08_DECISION_LOG.md](08_DECISION_LOG.md).
- [x] Verify every `REQ-XXX` maps to a module in [02_SDD.md](02_SDD.md).
- [ ] Verify all `REQ-XXX` entries pass automated and visual checks in `03_TEST_SPEC.md` and `06_VV.md`.
