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

import Link from "next/link";
import { PROJECTS } from "@/data/projects";

export default function VizPage() {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 sm:p-7 bg-[#06070f] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {/* Header */}
      <div className="mb-6 sm:mb-7">
        <div className="text-[10px] tracking-[0.2em] text-white/40 uppercase mb-1.5">
          Space Viz
        </div>
        <h1 className="text-lg sm:text-xl font-medium text-white/90 m-0">
          All Visualizations
        </h1>
        <p className="text-xs text-white/50 mt-1 mb-0">
          {PROJECTS.filter((p) => p.status === "live").length} live
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {PROJECTS.map((project) => {
          const isLive = project.status === "live";

          const card = (
            <div
              className={`
                rounded-[10px] border border-white/[0.07] bg-[#0a0b14]
                p-4 sm:p-5 flex flex-col gap-3
                transition-[border-color,background] duration-150
                ${
                  isLive
                    ? "opacity-100 cursor-pointer hover:bg-[#0d0e1a]"
                    : "opacity-50 cursor-default"
                }
              `}
              onMouseEnter={(e) => {
                if (!isLive) return;
                (e.currentTarget as HTMLElement).style.borderColor =
                  project.color + "44";
              }}
              onMouseLeave={(e) => {
                if (!isLive) return;
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(255,255,255,0.07)";
              }}
            >
              {/* Top row */}
              <div className="flex justify-between items-start">
                <span className="text-[22px]" style={{ color: project.color }}>
                  {project.icon}
                </span>
                <span
                  className="text-[9px] tracking-[0.12em] px-2 py-0.5 rounded border"
                  style={{
                    borderColor: isLive
                      ? project.color + "35"
                      : "rgba(255,255,255,0.12)",
                    background: isLive ? project.color + "15" : "transparent",
                    color: isLive ? project.color : "rgba(255,255,255,0.4)",
                  }}
                >
                  {project.badge}
                </span>
              </div>

              {/* Title */}
              <div>
                <div className="text-sm font-medium text-white/90 mb-0.5">
                  {project.title}
                </div>
                <div className="text-[11px] text-white/50">
                  {project.subtitle}
                </div>
              </div>

              {/* Description */}
              <p className="text-[11px] text-white/60 leading-relaxed m-0 line-clamp-3">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-1.5 py-0.5 rounded-[3px] border border-white/[0.12] text-white/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center border-t border-white/[0.08] pt-3">
                <span className="text-[10px] text-white/35 font-mono">
                  {project.tech}
                </span>
                <span
                  className="text-[10px]"
                  style={{
                    color: isLive ? project.color : "rgba(255,255,255,0.35)",
                  }}
                >
                  {isLive ? "↗ Open" : "Soon"}
                </span>
              </div>
            </div>
          );

          return isLive ? (
            <Link
              key={project.id}
              href={`/viz/${project.id}`}
              className="no-underline"
            >
              {card}
            </Link>
          ) : (
            <div key={project.id}>{card}</div>
          );
        })}
      </div>
    </div>
  );
}
