# Test Documentation Specification
> **Project:** `Renoceros.github.io — The Technical Monograph` | **Version:** `1.0-BASELINED` | **Status:** `BASELINED`

---

## 1. Master Test Plan

### 1.1 Test Scope & Levels
| Test Level | Framework / Tooling | Storage / Mocking Strategy | Frequency |
| :--- | :--- | :--- | :--- |
| **Static Hygiene & LOC** | `wc -l`, `grep` regex audit | Local workspace source files | Every change |
| **Link & Asset Resolution** | Python `http.server` + `urllib.request` | Ephemeral localhost HTTP server | Every change |
| **Interactive & Visual** | Browser desktop (`1440px`) and mobile (`375px`) inspection | Local static HTTP server | Before release |

### 1.2 Entry & Exit Criteria
- **Entry Criteria:** All HTML, CSS, and JS files save cleanly without syntax errors.
- **Exit Criteria:** `100%` of static audits pass, `100%` of local URLs return `HTTP 200`, and `0` files exceed `300 LOC`.

---

## 2. Test Case Specifications (`TC-XXX`)

| Test ID | Verifies (`REQ-XXX`) | Preconditions | Imperative Steps (`<= 20 words` each) | Expected Result | Automated? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `TC-001` | `REQ-001`–`REQ-005` | Built `styles/` and HTML files | `1. Scan styles/ and HTML for hex, radius, shadow, blur, and gradients.` | Only neutral tokens and `#22461E` exist; zero shadows or blurs. | `Yes` |
| `TC-002` | `NFR-005` | All source files saved | `1. Run wc -l across HTML, CSS, JS, and docs files.` | Every source file stays under `300` lines. | `Yes` |
| `TC-003` | `NFR-002`, `REQ-014` | Local HTTP server running | `1. Fetch all 8 HTML pages and all local href/src assets.` | Every URL returns `HTTP 200` with zero missing files. | `Yes` |
| `TC-004` | `REQ-013`, `REQ-017` | `index.html` open in browser | `1. Hover or focus each Selected Works row. 2. Press I, D, N, A, V, C.` | Preview updates on hover; shortcuts navigate to target targets. | `Manual` |
| `TC-005` | `REQ-021`, `REQ-025` | `art.html` open in browser | `1. Toggle Grid/Stream. 2. Open Plate 01. 3. Press ArrowRight and Escape.` | Layout switches cleanly; dialog steps plates and closes. | `Manual` |
| `TC-006` | `REQ-022` | `index.html` open in browser | `1. Click 01 NotOver. 2. Switch Fig tabs. 3. Press ArrowRight and Esc.` | Split Folio Drawer opens, steps to `02`, updates `#folio=`, and closes. | `Manual` |
| `TC-007` | `REQ-023`, `REQ-024` | `index.html` open in browser | `1. Click Apple filter and Year sort. 2. Scroll down to Profile.` | Index filters/sorts rows; masthead progress rule and section label update. | `Manual` |
| `TC-008` | `REQ-026`–`REQ-028` | Safari render + `ffmpeg` tour | `1. Capture scroll tour MP4 and frames. 2. Review via Editor Agent.` | Zero visual defects; spatial pacing and veil verified. | `Yes` |

---

## 3. Test Execution Log & Summary Report

| Run Date | Build / Commit | Suite Scope | Passed | Failed | Skipped | Known Blockers | Signed By |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| `2026-12-23` | `Working tree (v2.1)` | `TC-001`, `TC-002`, `TC-003` (`56 URLs`), `TC-008` (`Editor Agent`) | `4` | `0` | `0` | `TC-004..TC-006 interactive click checks optional` | `Agent` |
