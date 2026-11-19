"use client";

/*
 * space-viz - An interactive astrophysics visualization
 * Copyright (C) 2026 Md. Mehadi Hasan
 *
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Licensed under the GNU AGPL-3.0-only, with additional terms under
 * Section 7 of the AGPL-3.0. See LICENSE and NOTICE for details.
 *
 * Original Author: Md. Mehadi Hasan
 */

const LEGEND_ITEMS = [
  { color: "#d4eaff", label: "galaxy clusters — gravitational nodes" },
  { color: "#4488cc", label: "dark matter filaments" },
  { color: "#1a4a6a", label: "voids — underdense regions" },
  { color: "#ffe4a0", label: "active galactic nuclei / quasars" },
  { color: "#77aaff", label: "baryonic matter — sheets & walls" },
];

export function TopBar() {
  return (
    <div className="absolute top-0 left-0 right-0 px-5 py-4 flex justify-between items-start bg-gradient-to-b from-black/90 to-transparent pointer-events-none">
      {/* Title block */}
      <div>
        <h1 className="text-[11px] tracking-[5px] uppercase text-[#c8d8ff] mb-1">
          Cosmic Web — Large Scale Structure
        </h1>
        <p className="text-[7.5px] tracking-[2px] uppercase text-[#445]">
          Λ CDM Simulation · Filaments · Voids · Nodes
        </p>
        <ul className="mt-3 flex flex-col gap-[5px]">
          {LEGEND_ITEMS.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-2 text-[8px] tracking-[1.5px] uppercase"
            >
              <span
                className="w-[5px] h-[5px] rounded-full flex-shrink-0"
                style={{ background: item.color }}
              />
              <span style={{ color: item.color }}>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Metrics */}
      <div className="text-right flex flex-col gap-1">
        {[
          ["scale", "~500 Mpc/h"],
          ["redshift", "z = 0.0"],
          ["dark matter", "Ω_m = 0.315"],
          ["dark energy", "Ω_Λ = 0.685"],
          ["Hubble", "H₀ = 67.4 km/s/Mpc"],
          ["σ₈", "0.811"],
        ].map(([label, val]) => (
          <p
            key={label}
            className="text-[7.5px] text-[#445] tracking-[1px] font-mono"
          >
            {label} <span className="text-[#8ab]">{val}</span>
          </p>
        ))}
      </div>
    </div>
  );
}
