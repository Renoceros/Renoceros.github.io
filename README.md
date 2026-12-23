# Renoceros.github.io — The Technical Monograph

Personal portfolio and technical monograph of **Moreno Kristovan** (`Renoceros`) — Systems Engineer & Technical Product Architect.

Live Site: [https://renoceros.github.io](https://renoceros.github.io)

---

## 1. Architectural Philosophy

- **Archival Monochrome:** Light-only `#F7F7F5` paper canvas, `#0A0A0A` primary ink, `#525252` secondary ink, and `#D4D4D4` `1px` rules.
- **The Printer's Seal:** `#22461E` is the sole chromatic value across the site, reserved for the `Renoceros.` masthead mark and micro-signals.
- **12-Column Swiss Grid:** Pure CSS Grid with `0px` border-radius, zero drop shadows, zero gradients, and zero third-party UI frameworks.
- **Editorial Typography:** `Instrument Serif` display headlines paired with `Inter` body text and `JetBrains Mono` (`tabular-nums`) metadata.
- **Keyboard Navigation:**
  - `I` / `S` / `P`: Jump to Selected Works Index
  - `D`: Jump to Apple Developer Academy
  - `N`: Jump to Architectural Invariants
  - `A`: Jump to Colophon & Contact
  - `V`: Open Atelier Plates (`art.html`)
  - `C`: Download CV (`assets/Moreno_Kristovan_CV.pdf`)

---

## 2. Featured Systems (`projects/*.html`)

1. **NotOver** (`projects/notover.html`): Zero-VM Windows game orchestrator for Apple Silicon macOS using Wine 11.23 ARM64EC, FEX-darwin, DXMT, and KosmicKrisp.
2. **StereoPose 6D** (`projects/stereopose-6d.html`): Continuous 6DoF spatial pose estimation from stereo camera pairs via `SO(3)` manifold projection.
3. **BetterGitGraph** (`projects/bettergitgraph.html`): Published VS Code extension rendering Git commit DAGs with hash-deterministic routing and safety previews.
4. **AI-TL** (`projects/ai-tl.html`): Multimodal comic localization pipeline coordinating OCR, background inpainting, and cross-panel LLM routing.
5. **Hapticle** (`projects/hapticle.html`): Physical force simulation engine on 120Hz `CADisplayLink` coordinating `CoreHaptics` transients with `AudioToolbox`.
6. **Reefora** (`projects/reefora.html`): 2.5D marine restoration sandbox built for Living Seas Bali, backed by a pure Swift `EcoEngine` domain package.

---

## 3. Directory Structure

```text
Renoceros.github.io/
├── index.html                    # Monograph home, hero colophon, Selected Works index, Academy, Invariants, Contact
├── art.html                      # Atelier archival plate catalog (PL. 01 - PL. 10)
├── projects/                     # Dedicated Case Study technical spreads
│   ├── notover.html
│   ├── stereopose-6d.html
│   ├── bettergitgraph.html
│   ├── ai-tl.html
│   ├── hapticle.html
│   └── reefora.html
├── styles/                       # Modular CSS (< 300 LOC per file)
│   ├── tokens.css
│   ├── layout.css
│   ├── hero.css
│   ├── index-table.css
│   ├── sections.css
│   ├── spreads.css
│   └── drawer.css
├── js/                           # Vanilla JS interactions (< 300 LOC per file)
│   ├── folio-data.js
│   ├── folio-drawer.js
│   ├── monograph.js
│   ├── atelier.js
│   └── textile-veil.js
├── docs/                         # Engineering documentation suite
│   ├── 01_SRS.md
│   ├── 02_SDD.md
│   ├── 03_TEST_SPEC.md
│   ├── 06_VV.md
│   └── 08_DECISION_LOG.md
├── icon.svg                      # Printer's Seal brandmark (#22461E)
├── robots.txt                    # Search crawler directives
├── sitemap.xml                   # Search engine sitemap
└── assets/                       # Case study imagery, CV PDF, and Atelier artwork plates
```

---

## 4. Local Development

Serve the repository with any static HTTP server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser.
