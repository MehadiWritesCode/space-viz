// src/data/projects.ts
// নতুন project যোগ করতে এই array তে entry যোগ করুন
// Sidebar এবং বাকি সব component automatically আপডেট হবে

export const PROJECTS = [
  {
    id: "kerr-black-hole",
    status: "live" as const,
    icon: "◎",
    title: "Kerr Black Hole",
    subtitle: "General Relativistic Visualization",
    badge: "GR PHYSICS",
    year: "2024",
    color: "#7c3aed",
    tags: ["Three.js", "GLSL", "WebGL", "Astrophysics"],
    tech: "Three.js + Custom GLSL Shaders",
    description:
      "Near-extremal Kerr metric (a=0.998M) rendered with Boyer-Lindquist coordinates. Features Novikov-Thorne accretion disk, Blandford-Znajek relativistic jets, photon spheres (n=0,1,2), and ergosphere frame dragging.",
    details: [
      { label: "Spin Parameter", value: "a = 0.998 M (near-extremal)" },
      { label: "ISCO Radius", value: "r ≈ 1.237 Rs" },
      { label: "Ergosphere", value: "r_erg = 2M (equatorial)" },
      { label: "Jet Power", value: "∝ a² / (1 + √(1−a²))²" },
      { label: "Coordinates", value: "Boyer-Lindquist" },
    ],
  },
  {
    id: "solar-system",
    status: "live" as const,
    icon: "⊙",
    title: "Solar System",
    subtitle: "Deep Space Explorer",
    badge: "ORBITAL MECHANICS",
    year: "2024",
    color: "#0ea5e9",
    tags: ["Three.js", "Kepler", "J2000", "Astronomy"],
    tech: "Three.js + Kepler Orbital Mechanics",
    description:
      "Accurate J2000.0 orbital elements for all 8 planets + dwarf planets. Full Kepler equation solver (Newton-Raphson), logarithmic scale display, asteroid belt with Kirkwood gaps, Kuiper Belt, and Oort Cloud.",
    details: [
      { label: "Epoch", value: "J2000.0 Heliocentric" },
      { label: "Solver", value: "Newton-Raphson Kepler (60 iter)" },
      { label: "Bodies", value: "8 planets + 5 dwarfs + 3 comets" },
      { label: "Scale", value: "Logarithmic (log₁₀)" },
      { label: "Sim Speed", value: "1 day/s → 10 yr/s" },
    ],
  },
  {
    id: "milky-way",
    status: "live" as const,
    icon: "⊛",
    title: "Milky Way",
    subtitle: "Visual Galaxy Explorer",
    badge: "GALACTIC STRUCTURE",
    year: "2025",
    color: "#2563eb",
    tags: ["Three.js", "GLSL", "WebGL", "Astrophysics"],
    tech: "Three.js + Custom GLSL + UnrealBloom",
    description:
      "Interactive 3D model of the Milky Way (SBbc barred spiral) with 130,000+ differentially rotating stars. Features realistic O/B/A/F/G/K/M spectral color grading, HII regions, planetary nebulae, globular clusters, Sgr A* accretion disk, relativistic jets, dark matter halo, Solar System 'You Are Here' marker, named spiral arm labels, and Wikipedia-linked hover cards for 30+ objects.",
    details: [
      { label: "Type", value: "SBbc Barred Spiral" },
      { label: "Center", value: "Sgr A* — 4.154×10⁶ M☉" },
      { label: "Diameter", value: "~100,000 ly (~30.7 kpc)" },
      { label: "Bar Length", value: "~27,000 ly (44° to Sun–center)" },
      { label: "Sun Distance", value: "~26,000 ly — Orion Spur" },
      { label: "Rotation", value: "v_c ≈ 220 km/s (flat curve)" },
      { label: "Stars", value: "~200–400 billion" },
      { label: "Dark Matter", value: "~85% of total mass, R > 80 kly" },
    ],
  },
  {
    id: "neutron-star",
    status: "live" as const,
    icon: "✶",
    title: "Neutron Star",
    subtitle: "PSR B0531+21 — Crab Pulsar",
    badge: "STELLAR REMNANT",
    year: "2025",
    color: "#0891b2",
    tags: ["Three.js", "GLSL", "WebGL", "Astrophysics"],
    tech: "Three.js r128 + Custom GLSL Shaders",
    description:
      "High-fidelity 3D model of the Crab Pulsar (PSR B0531+21) — a neutron star born in the supernova of 1054 AD. Features a surface shader with polar hotspots and fbm noise, dipole magnetic field lines, relativistic jets, accretion disk, atmospheric rim glow, and an interactive size comparison panel showing the neutron star versus the Sun to scale.",
    details: [
      { label: "Mass", value: "1.4 M☉" },
      { label: "Radius", value: "~11 km" },
      { label: "Spin Rate", value: "30 Hz (33 ms period)" },
      { label: "Magnetic Field", value: "~10¹² Gauss" },
      { label: "Surface Temp", value: "~10⁶ K (X-ray)" },
      { label: "Density", value: "~10¹⁷ kg/m³ (nuclear)" },
      { label: "SN Date", value: "1054 AD (recorded)" },
      { label: "Distance", value: "6,500 ly (2 kpc)" },
    ],
  },
] as const;

// TypeScript type
export type Project = (typeof PROJECTS)[number];
