# 🌌 Space Viz

An interactive astrophysics visualization portfolio built with **Next.js 15**, **Three.js**, and **custom GLSL shaders** — exploring the universe from stellar nurseries to black holes.

**Live demo:** [space-viz.vercel.app](https://space-viz.ntlify.app)

## 📄 License

[![License: AGPL v3](https://img.shields.io/badge/License-AGPLv3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)

Copyright © 2026 **Md. Mehadi Hasan**.

space-viz is licensed under the [GNU Affero General Public License v3.0](./LICENSE) (AGPL-3.0-only), with additional attribution and naming terms under Section 7 of the AGPL-3.0. See the [NOTICE.md](./NOTICE.md) file for details.

## Created by **Md. Mehadi Hasan**.

---

## ✨ Visualizations

| ID                 | Title                      | Badge              | Year |
| ------------------ | -------------------------- | ------------------ | ---- |
| `cosmic-web`       | **Cosmic Web**             | COSMOLOGY          | 2025 |
| `nebula`           | **Stellar Nursery Nebula** | NEBULA PHYSICS     | 2025 |
| `solar-system`     | **Solar System**           | ORBITAL MECHANICS  | 2024 |
| `milky-way`        | **Milky Way**              | GALACTIC STRUCTURE | 2025 |
| `supernova`        | **Type II Supernova**      | STELLAR DEATH      | 2025 |
| `neutron-star`     | **Neutron Star**           | STELLAR REMNANT    | 2025 |
| `kerr-black-hole`  | **Kerr Black Hole**        | GR PHYSICS         | 2024 |
| `galaxy-collision` | **Galaxy Collision**       | GALACTIC DYNAMICS  | 2026 |
| `wormhole`         | **Wormhole**               | SPACETIME PHYSICS  | 2025 |

### Cosmic Web

Interactive visualization of large-scale cosmic structure based on ΛCDM cosmology. Simulates galaxy cluster nodes with NFW dark matter halo profiles, Bézier-curved dark matter filaments with baryon streaming, cosmic voids, and baryonic sheet/wall particles. FBM density field drives node placement via Zel'dovich approximation.

- Box Scale: ~500 Mpc/h | Redshift: z = 0.0 | H₀ = 67.4 km/s/Mpc | BAO Scale: ~150 Mpc

### Stellar Nursery Nebula

Interactive 3D stellar nursery simulating radiative MHD and photoionisation physics. Renders five distinct layers: H-α ionised hydrogen gas (Strömgren sphere), [OIII] doubly-ionised oxygen emission, curl-noise advected dust lanes, protostellar cores with YSO bipolar jets, and Rayleigh-Taylor shock fronts.

- Emission Lines: H-α 656 nm, [OIII] 495/500 nm | Shock Type: Rankine-Hugoniot, Mach 5–40 | Age: ~3 Myr

### Solar System

Accurate J2000.0 orbital elements for all 8 planets + dwarf planets. Full Kepler equation solver (Newton-Raphson), logarithmic scale display, asteroid belt with Kirkwood gaps, Kuiper Belt, and Oort Cloud.

- Epoch: J2000.0 Heliocentric | Solver: Newton-Raphson (60 iter) | Bodies: 8 planets + 5 dwarfs + 3 comets

### Milky Way

Interactive 3D model of the Milky Way (SBbc barred spiral) with 130,000+ differentially rotating stars. Features realistic O/B/A/F/G/K/M spectral color grading, HII regions, planetary nebulae, globular clusters, Sgr A\* accretion disk, relativistic jets, dark matter halo, and Wikipedia-linked hover cards for 30+ named objects.

- Type: SBbc Barred Spiral | Center: Sgr A\* — 4.154×10⁶ M☉ | Diameter: ~100,000 ly | Stars: ~200–400 billion

### Type II Supernova

Animated 6-phase simulation of a Type II core-collapse supernova. Progresses through pre-collapse stellar onion layers, iron core photodisintegration, neutrino burst (10⁵³ erg), SASI shockwave propagation, heavy-element ejecta nucleosynthesis, and final neutron star remnant formation.

- Progenitor Mass: ~20 M☉ | Shock Velocity: ~15,000 km/s | Neutrino Energy: ~3×10⁵³ erg | Phases: 6

### Neutron Star — Crab Pulsar

High-fidelity 3D model of PSR B0531+21 (Crab Pulsar), born in the supernova of 1054 AD. Features surface shader with polar hotspots, dipole magnetic field lines, relativistic jets, accretion disk, and an interactive size comparison vs the Sun.

- Mass: 1.4 M☉ | Radius: ~11 km | Spin: 30 Hz | B-field: ~10¹² Gauss | Density: ~10¹⁷ kg/m³

### Kerr Black Hole

Near-extremal Kerr metric (a = 0.998M) rendered with Boyer-Lindquist coordinates. Features Novikov-Thorne accretion disk with full Doppler beaming and gravitational redshift, Blandford-Znajek relativistic jets, photon spheres (n = 0, 1, 2), and ergosphere frame dragging.

- Spin: a = 0.998M (near-extremal) | ISCO: r ≈ 1.237 Rs | Coordinates: Boyer-Lindquist

### Galaxy Collision

Interactive simulation of a Milky Way–Andromeda style collision using Toomre restricted three-body approximation. Demonstrates tidal bridges and tails, dark matter halo overlap, starburst triggering from gas compression, and gradual merger into an elliptical remnant — "Milkomeda".

- Model: Toomre Restricted 3-body | Particles: ~10,000 | Mass Ratio: 1:1 | Final State: Elliptical remnant

### Wormhole — Einstein-Rosen Bridge

Interactive 3D visualization of a traversable Morris-Thorne wormhole stabilized by exotic matter with negative energy density (NEC violation). Features a custom embedding-diagram surface shader with iridescent exotic matter sheen, infalling photon spirals with gravitational blueshift, Hawking radiation particle emission, tidal force vector animation, and a curved spacetime grid. Includes 5 color themes, real-time traversal camera animation, and a procedural Web Audio ambient soundscape (40 Hz drone, sawtooth throat hum, white-noise particle shimmer).

- Metric: Morris-Thorne ds²=−dt²+dl²+(r₀²+l²)dΩ² | Throat Radius: r₀ = 2.4 AU | Exotic Matter: ρ < 0 (NEC violated) | Tidal Stress: ~10⁶ N/m² | Exit Region: Parallel sheet — CTC possible

---

## 🏗️ Project Structure

```
space-viz/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── globals.css
│   └── viz/
│       ├── layout.tsx      # Viz shell layout
│       ├── page.tsx        # Viz index/gallery
│       └── [slug]/
│           └── page.tsx    # Dynamic viz route
├── components/
│   ├── Sidebar.tsx         # Project navigation sidebar
│   ├── VizFrame.tsx        # iframe wrapper for HTML viz
│   ├── VizLayoutClient.tsx # Client-side layout controller
│   └── DetailPannel.tsx    # Physics detail panel
├── data/
│   └── projects.ts         # All project metadata + physics params
└── public/
    ├── cosmic-web/index.html
    ├── galaxy-collision/index.html
    ├── kerr-black-hole/index.html
    ├── milky-way/index.html
    ├── nebula/index.html
    ├── neutron-star/index.html
    ├── solar-system/index.html
    ├── supernova/index.html
    └── wormhole/index.html
```

---

## 🛠️ Tech Stack

| Layer           | Technology                                                            |
| --------------- | --------------------------------------------------------------------- |
| Framework       | Next.js 16.2.6 (App Router)                                               |
| Language        | TypeScript                                                            |
| Styling         | Tailwind CSS                                                          |
| 3D Engine       | Three.js r128 / r160                                                  |
| Shaders         | Custom GLSL (vertex + fragment)                                       |
| Post-processing | UnrealBloom (EffectComposer)                                          |
| Physics         | Kepler, Toomre N-body, Novikov-Thorne, Boyer-Lindquist, Morris-Thorne |
| Noise           | FBM, curl-noise, Simplex                                              |
| Audio           | Web Audio API (procedural ambient soundscape)                         |
| Linting         | ESLint                                                                |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/your-username/space-viz.git
cd space-viz
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

---

## 🌐 Routes

| Route         | Description                     |
| ------------- | ------------------------------- |
| `/`           | Home / landing page             |
| `/viz`        | Gallery — all visualizations    |
| `/viz/[slug]` | Individual visualization viewer |

Each visualization is a self-contained `public/<slug>/index.html` served inside an `<iframe>` via `VizFrame.tsx`. The sidebar (`Sidebar.tsx`) handles navigation and the detail panel (`DetailPannel.tsx`) shows physics parameters per project.

---

## 🔬 Physics & Rendering Notes

**Kerr Black Hole** uses Boyer-Lindquist coordinates with a near-extremal spin parameter (a = 0.998M). The accretion disk implements the full Novikov-Thorne temperature profile with Doppler beaming (β → D⁴) and gravitational redshift. Photon ring multiplicity (n = 0, 1, 2) is approximated via concentric photon spheres.

**Galaxy Collision** uses the Toomre (1972) restricted three-body method: two massive galaxy cores exert gravity on massless test particles (stars), while the cores follow a prescribed Keplerian encounter orbit. This captures tidal tail formation faithfully at low computational cost.

**Cosmic Web** places nodes via a Zel'dovich approximation over an FBM density field. Filaments are Bézier curves connecting cluster pairs; void regions are identified by δ ≪ −0.8. NFW profiles modulate node brightness and size.

**Nebula** runs a layered particle system: Strömgren sphere (H-α), [OIII] shell, curl-noise dust lanes, YSO jets, and Rayleigh-Taylor instability fronts — all composited with UnrealBloom.

**Wormhole** implements the Morris-Thorne metric (ds²=−dt²+dl²+(r₀²+l²)dΩ²) as a surface of revolution. The embedding diagram uses a custom GLSL shader with iridescent HSL color cycling, Fresnel rim lighting, and geodesic grid lines. Particles are rendered with Gaussian-falloff CanvasTextures to avoid WebGL square-point artifacts. The Web Audio soundscape layers a 40 Hz sine drone (with 3-cent detune beating), a sawtooth throat hum modulated by a 0.3 Hz LFO through a bandpass filter, and high-passed white noise — all mixed through a master gain for real-time on/off control.

---

_Built with Three.js, GLSL, and a deep love for astrophysics._
