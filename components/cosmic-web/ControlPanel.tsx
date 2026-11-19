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

import { ViewMode } from "./types/cosmicTypes";

interface ControlPanelProps {
  mode: ViewMode;
  zoom: number;
  onModeChange: (m: ViewMode) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
}

const MODES: { id: ViewMode; label: string }[] = [
  { id: "all", label: "All Layers" },
  { id: "fil", label: "Filaments" },
  { id: "nod", label: "Nodes" },
  { id: "void", label: "Voids" },
];

const INFO_PANELS = [
  {
    title: "Dark Matter Web",
    val: "Zel'dovich approx.",
    desc: "Gravitational collapse along pancakes & filaments. Halos form at intersections. N-body traced.",
  },
  {
    title: "Filament Spine",
    val: "ξ(r) ∝ r^{−γ}",
    desc: "Power spectrum P(k). Baryon acoustic oscillations. 150 Mpc BAO scale. SDSS confirmed.",
  },
  {
    title: "Void Statistics",
    val: "δ ≪ −0.8",
    desc: "Underdense bubbles 10–100 Mpc. Alcock-Paczyński effect. Dark energy probe. DESI survey.",
  },
  {
    title: "Galaxy Clustering",
    val: "b · δ_dm",
    desc: "Bias factor b≈1–3. HOD model. NFW profiles. Stellar-to-halo mass relation SHMR.",
  },
  {
    title: "Reionization",
    val: "z ~ 6–12",
    desc: "UV photons from first stars ionize IGM. Lyman-α forest. Cosmic dawn mapped by 21-cm signal.",
  },
];

export function ControlPanel({
  mode,
  zoom,
  onModeChange,
  onZoomIn,
  onZoomOut,
}: ControlPanelProps) {
  return (
    <>
      {/* Mode buttons — left middle */}
      <div className="absolute top-1/2 left-4 -translate-y-1/2 flex flex-col gap-[6px]">
        {MODES.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => onModeChange(id)}
            className={[
              "font-mono text-[6.5px] tracking-[1.5px] uppercase px-3 py-[5px] rounded-sm border transition-colors cursor-pointer text-center",
              mode === id
                ? "bg-[rgba(100,160,255,0.12)] border-[#1a3a5a] text-[#7ab]"
                : "bg-[rgba(100,160,255,0.04)] border-[#111] text-[#334] hover:border-[#1a2a4a] hover:text-[#6ab]",
            ].join(" ")}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Hint — right middle */}
      <div className="absolute top-1/2 right-4 -translate-y-1/2 text-right pointer-events-none">
        {["drag → orbit", "scroll → zoom", "pinch → zoom"].map((t) => (
          <p
            key={t}
            className="font-mono text-[7px] text-[#2a3a4a] tracking-[1px] mb-1"
          >
            {t}
          </p>
        ))}
      </div>

      {/* Bottom panel */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/92 to-transparent">
        {/* Info grid */}
        <div
          className="grid border-t border-[#111]"
          style={{ gridTemplateColumns: "repeat(5,1fr)" }}
        >
          {INFO_PANELS.map((p) => (
            <div
              key={p.title}
              className="px-3 py-[10px] border-r border-[#0d0d0d] last:border-r-0"
            >
              <p className="font-mono text-[6.5px] text-[#445] tracking-[2px] uppercase mb-1">
                {p.title}
              </p>
              <p className="font-mono text-[9.5px] text-[#8ab] mb-0.5">
                {p.val}
              </p>
              <p className="font-mono text-[6.5px] text-[#333] leading-[1.8]">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Zoom row */}
        <div className="flex justify-center gap-2.5 items-center py-2 pb-[10px]">
          <button
            onClick={onZoomIn}
            className="font-mono text-[7.5px] tracking-[1px] text-[#556] bg-[rgba(100,160,255,0.05)] border border-[#1a2a3a] px-[18px] py-1 rounded-sm cursor-pointer hover:bg-[rgba(100,160,255,0.1)] hover:border-[#2a4a6a] hover:text-[#8ab] transition-colors"
          >
            + ZOOM
          </button>
          <span className="font-mono text-[7.5px] text-[#445] min-w-[40px] text-center">
            {zoom}×
          </span>
          <button
            onClick={onZoomOut}
            className="font-mono text-[7.5px] tracking-[1px] text-[#556] bg-[rgba(100,160,255,0.05)] border border-[#1a2a3a] px-[18px] py-1 rounded-sm cursor-pointer hover:bg-[rgba(100,160,255,0.1)] hover:border-[#2a4a6a] hover:text-[#8ab] transition-colors"
          >
            ZOOM −
          </button>
        </div>
      </div>
    </>
  );
}
