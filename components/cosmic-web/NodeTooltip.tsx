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

import { TooltipState, TooltipType } from "./types/cosmicTypes";

const TOOLTIP_DATA: Record<
  TooltipType,
  { color: string; title: string; lines: { label: string; val: string }[] }
> = {
  QUASAR: {
    color: "#ffb84d",
    title: "Active Galactic Nucleus / Quasar",
    lines: [
      { label: "Type", val: "AGN — Supermassive Black Hole" },
      { label: "Luminosity", val: "10⁴⁶ – 10⁴⁸ erg/s" },
      { label: "Redshift", val: "z ~ 0 – 7" },
      { label: "Note", val: "Brightest objects in universe" },
    ],
  },
  CLUSTER: {
    color: "#c8e8ff",
    title: "Galaxy Cluster — Gravitational Node",
    lines: [
      { label: "Type", val: "Dark Matter Halo" },
      { label: "Mass", val: "10¹⁴ – 10¹⁵ M☉" },
      { label: "Profile", val: "NFW density profile" },
      { label: "Note", val: "Filament intersection point" },
    ],
  },
  VOID: {
    color: "#2255aa",
    title: "Cosmic Void — Underdense Region",
    lines: [
      { label: "Type", val: "Underdense bubble" },
      { label: "Density", val: "δ ≪ −0.8" },
      { label: "Diameter", val: "10 – 100 Mpc" },
      { label: "Note", val: "~80% of universe volume" },
    ],
  },
};

interface NodeTooltipProps {
  state: TooltipState;
}

export function NodeTooltip({ state }: NodeTooltipProps) {
  const data = TOOLTIP_DATA[state.type];

  return (
    <div
      className={[
        "fixed pointer-events-none z-[9999] max-w-[210px] transition-opacity duration-[180ms]",
        state.visible ? "opacity-100" : "opacity-0",
      ].join(" ")}
      style={{ left: state.x, top: state.y }}
    >
      <div className="bg-[rgba(4,10,22,0.92)] border border-[#1a3a5a] rounded-[3px] px-[11px] py-2 backdrop-blur-sm">
        <div
          className="w-[6px] h-[6px] rounded-full mb-1.5"
          style={{
            background: data.color,
            boxShadow: `0 0 6px 2px ${data.color}`,
          }}
        />
        <p
          className="font-mono text-[8px] tracking-[2px] uppercase mb-1.5"
          style={{ color: data.color }}
        >
          {data.title}
        </p>
        <div className="font-mono text-[7px] text-[#556] leading-[1.8] tracking-[0.5px]">
          {data.lines.map(({ label, val }) => (
            <div key={label}>
              {label}: <span className="text-[#8ab]">{val}</span>
            </div>
          ))}
          {state.mass !== undefined && (
            <div>
              Mass (rel):{" "}
              <span className="text-[#8ab]">
                {(state.mass * 5e14).toExponential(1)} M☉
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
