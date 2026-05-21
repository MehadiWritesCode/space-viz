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
] as const;

// TypeScript type
export type Project = (typeof PROJECTS)[number];
