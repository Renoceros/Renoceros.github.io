/* ==========================================================================
   THE TECHNICAL MONOGRAPH — js/folio-data.js
   Canonical Case Study Catalog for In-Page Split Folio Drawer & Preview Stage
   ========================================================================== */

window.FOLIO_CATALOG = [
  {
    slug: 'notover',
    num: '01',
    title: 'NotOver — Zero-VM Windows Game Orchestrator',
    role: 'Creator & Systems Architect',
    stack: 'Swift 6 / Wine ARM64EC / FEX / DXMT / KosmicKrisp',
    year: '2026 (v0.3.0-m1 Alpha)',
    platform: 'macOS 27+ Apple Silicon (Darwin arm64)',
    spreadUrl: 'projects/notover.html',
    prose: [
      'Zero-VM, 100% open-source Windows game compatibility orchestrator running natively inside Darwin arm64 user-space on Apple Silicon. Pairs Wine 11.23 ARM64EC with FEX-darwin so Wine and graphics translators execute as native arm64 Mach-O binaries while JIT-translating only guest Windows PE code, avoiding Rosetta 2 lock-in and 20+ GB Linux virtual machines.',
      'Routes D3D10/11 directly to Apple Metal in one hop via DXMT (winemetal.so) with MetalFX upscaling, and routes D3D9 and Vulkan through DXVK and Mesa KosmicKrisp (Vulkan 1.4 on Metal). Includes sub-2 ms static PE inspection (NotOverPE), instant APFS clonefile(2) prefixes with Z:\\ host quarantine, and a persistent content-addressed ShaderVault.',
      'Engineered as a strict-concurrency Swift 6 package (NotOverModels, NotOverPE, NotOverCore, NotOverRuntime, NotOverBridges) sharing core actors between the notover CLI and SwiftUI NotOver.app. Verified on Apple M5 hardware across synthetic probes, Rung 1 (Papers, Please), and Rung 3 (Overcooked! 2), with ordered multi-setup .notover recipes shipped in v0.3.0-m1.'
    ],
    figures: [
      { src: 'assets/notover-schematic.svg', caption: 'Plate 01.1 — Zero-VM ARM64EC CPU JIT and 1-hop DXMT / KosmicKrisp Metal stack.', fit: 'contain' },
      { src: 'assets/notover-routing.svg', caption: 'Plate 01.2 — End-to-end CPU and Metal 4 translation topology.', fit: 'contain' },
      { src: 'assets/notover-modules.svg', caption: 'Plate 01.3 — Swift 6 strict-concurrency module topology.', fit: 'contain' }
    ],
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/Renoceros/NotOver' },
      { label: 'Architecture Blueprint', href: 'https://github.com/Renoceros/NotOver/blob/main/ARCHITECTURE.md' },
      { label: 'Releases (v0.3.0-m1)', href: 'https://github.com/Renoceros/NotOver/releases' }
    ]
  },
  {
    slug: 'stereopose-6d',
    num: '02',
    title: 'StereoPose 6D — Continuous 6DoF Pose Estimation',
    role: 'Lead AI Researcher',
    stack: 'Python / PyTorch / ConvNeXt-V2 Nano / SO(3)',
    year: '2025',
    platform: 'Stereo Vision / Spatial Compute',
    spreadUrl: 'projects/stereopose-6d.html',
    prose: [
      'Undergraduate thesis investigating real-time 6DoF object pose estimation from stereo camera pairs without LiDAR or dedicated depth sensor dependency.',
      'Replaced discontinuous Euler angles and quaternion antipodal ambiguities with a continuous 6D rotation formulation, projecting network outputs onto the SO(3) manifold via Gram-Schmidt orthogonalization.',
      'Evaluated baseline, Siamese late-fusion, and 6-channel early-fusion topologies using a lightweight ConvNeXt V2 Nano backbone across ArUco-annotated metric occlusion datasets.'
    ],
    figures: [
      { src: 'assets/stereopose-preview.png', caption: 'Fig. 01 — SO(3) manifold continuous rotation and stereo fusion overview.', fit: 'cover' }
    ],
    links: [
      { label: 'Read Thesis (PDF)', href: 'https://github.com/Renoceros/STEREO-6DOF/blob/main/32210013_hardcover_revisi2_perpus_18SEP_MERGED.pdf' },
      { label: 'Model Repository', href: 'https://github.com/Renoceros/STEREO-6DOF/tree/main' }
    ]
  },
  {
    slug: 'bettergitgraph',
    num: '03',
    title: 'BetterGitGraph — Interactive Git DAG for VS Code',
    role: 'Creator & Lead Developer',
    stack: 'TypeScript / VS Code API / DAG Topology',
    year: '2026',
    platform: 'VS Code Extension (100% Local-First)',
    spreadUrl: 'projects/bettergitgraph.html',
    prose: [
      'Open-source VS Code extension visualizing Git commit histories as clean topological Directed Acyclic Graphs (DAGs). Features hash-deterministic branch coloring, Bezier branch routing, and an interactive commit inspector.',
      'Incorporates a two-stage safety state machine that intercepts destructive operations (rebase, reset, cherry-pick) with plain-English terminal command previews before execution.',
      'Published to the VS Code Marketplace with local-first execution and organic developer adoption.'
    ],
    figures: [
      { src: 'assets/bettergitgraph-preview.jpeg', caption: 'Fig. 01 — Interactive DAG graph and Bezier branch routing inside VS Code.', fit: 'cover' },
      { src: 'assets/bettergitgraph-search.jpeg', caption: 'Fig. 02 — Git operations with ref and author tag filtering.', fit: 'cover' }
    ],
    links: [
      { label: 'VS Code Marketplace', href: 'https://marketplace.visualstudio.com/items?itemName=Renoceros.bettergitgraph' },
      { label: 'GitHub Repository', href: 'https://github.com/Renoceros/bettergitgraph' },
      { label: 'Docs Site', href: 'https://renoceros.github.io/bettergitgraph/' }
    ]
  },
  {
    slug: 'ai-tl',
    num: '04',
    title: 'AI-TL — Manga & Manhwa Localization Pipeline',
    role: 'Systems Author',
    stack: 'Python / OCR / Vision / LLM Routing',
    year: 'Active',
    platform: 'Automated Localization & Typesetting',
    spreadUrl: 'projects/ai-tl.html',
    prose: [
      'End-to-end multimodal localization pipeline engineered for vertical webcomics and manga. Coordinates text bubble segmentation, non-destructive background inpainting, and multi-frame dialogue translation.',
      'Uses contextual LLM routing across adjacent panels to preserve character voice and narrative continuity while disambiguating pronoun-light dialogue.',
      'Dynamically fits translated typography to target speech bubbles, reducing manual typesetting overhead.'
    ],
    figures: [
      { src: 'assets/translate-preview.png', caption: 'Fig. 01 — Multi-frame OCR, background inpainting, and context translation pipeline.', fit: 'cover' }
    ],
    links: [
      { label: 'View Pipeline Repository', href: 'https://github.com/Renoceros/AUTO-Translate' }
    ]
  },
  {
    slug: 'hapticle',
    num: '05',
    title: 'Hapticle — Physics-Driven Tactile Sensory Playground',
    role: 'Technical Product Lead',
    stack: 'Swift 6 / CoreHaptics / AudioToolbox / CADisplayLink',
    year: '2026',
    platform: 'iOS & watchOS',
    spreadUrl: 'projects/hapticle.html',
    prose: [
      'Real-time physical force and haptic simulation engine built natively for iOS and watchOS. Simulates rotary friction, spring elasticity, and mechanical detents directly in Swift state machines clocked to a 120Hz CADisplayLink render loop.',
      'Avoids the runtime overhead and thermal draw of heavy 3D game engines by modeling physical forces deterministically in native code.',
      'Synchronizes sub-millisecond CoreHaptics transient patterns with frequency-modulated AudioToolbox cues and low-latency visual feedback.'
    ],
    figures: [
      { src: 'assets/hapticle-preview.png', caption: 'Fig. 01 — CoreHaptics transient waveform synthesis and 120Hz link timing.', fit: 'cover' },
      { src: 'assets/hapticle-dial.jpeg', caption: 'Fig. 02 — Kinematic study for safe dial mechanical detent modeling.', fit: 'cover' }
    ],
    links: [
      { label: 'GitHub Profile', href: 'https://github.com/Renoceros' }
    ]
  },
  {
    slug: 'reefora',
    num: '06',
    title: 'Reefora — 2.5D Marine Restoration Sandbox',
    role: 'Technical Product Lead & Systems Architect',
    stack: 'Swift 6 / SwiftUI / SwiftData / SPM EcoEngine',
    year: '2026',
    platform: 'iOS (Living Seas Bali Partner)',
    spreadUrl: 'projects/reefora.html',
    prose: [
      'Interactive marine restoration simulation built in partnership with Living Seas Bali to engage conservation workshop alumni.',
      'Backed by EcoEngine, a decoupled pure Swift domain package modeling Shannon biodiversity indices, algae overgrowth dynamics, and herbivore recruitment curves.',
      'Governed by formal Architecture Decision Records (ADRs) to coordinate cross-functional engineering across an international squad, with domain logic verified through an independent headless Swift Package Manager test suite.'
    ],
    figures: [
      { src: 'assets/reefora-preview.png', caption: 'Fig. 01 — 2.5D marine restoration sandbox and EcoEngine domain model.', fit: 'cover' }
    ],
    links: [
      { label: 'Open Standalone Spread', href: 'projects/reefora.html', internal: true }
    ]
  }
];
