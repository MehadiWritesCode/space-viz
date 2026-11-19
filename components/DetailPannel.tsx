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

import { useState } from "react";
import type { Project } from "@/data/projects";
import Link from "next/link";

export default function DetailPanel({ project }: { project: Project }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isLive = project.status === "live";

  return (
    <>
      {/* ── DESKTOP PANEL ── */}
      <aside
        className={`
          hidden md:flex flex-col relative flex-shrink-0
          bg-[#06070d] border-r border-white/[0.06]
          overflow-y-auto overflow-x-hidden
          transition-all duration-200 ease-in-out h-full
          [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
        `}
        style={{
          width: collapsed ? 0 : "clamp(220px, 25vw, 288px)",
          minWidth: collapsed ? 0 : "clamp(220px, 25vw, 288px)",
        }}
      >
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`
            absolute top-3 z-10 w-8 h-8
            bg-[#0f1117] border border-white/25 rounded-md
            text-white/75 text-base font-semibold leading-none
            flex items-center justify-center cursor-pointer
            transition-all duration-150
            hover:bg-[#1c1f2e] hover:border-white/45 hover:text-white
          `}
          style={{ right: collapsed ? -18 : 8 }}
        >
          {collapsed ? "›" : "‹"}
        </button>

        {!collapsed && <PanelContent project={project} isLive={isLive} />}
      </aside>

      {/* ── MOBILE: FAB button ── */}
      <button
        className="md:hidden fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full border-none text-lg flex items-center justify-center cursor-pointer"
        onClick={() => setMobileOpen(true)}
        style={{
          background: project.color,
          boxShadow: `0 4px 20px ${project.color}55`,
        }}
      >
        ℹ
      </button>

      {/* ── MOBILE: Backdrop ── */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 z-[45]"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── MOBILE: Slide-up panel ── */}
      <div
        className={`
          md:hidden fixed bottom-0 left-0 right-0 h-[75vh] z-50
          bg-[#06070d] border-t border-white/[0.08]
          rounded-t-2xl flex flex-col
          transition-transform duration-300 ease-in-out
        `}
        style={{ transform: mobileOpen ? "translateY(0)" : "translateY(100%)" }}
      >
        <div className="flex justify-between items-center px-4 pt-3">
          <div className="w-9 h-1 rounded-full bg-white/20 mx-auto" />
          <button
            onClick={() => setMobileOpen(false)}
            className="bg-transparent border border-white/20 text-white/60 text-[13px] cursor-pointer px-2.5 py-0.5 rounded-[5px] leading-none hover:border-white/40 hover:text-white/90 transition-all duration-150"
          >
            ✕
          </button>
        </div>
        <div className="overflow-y-auto flex-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <PanelContent project={project} isLive={isLive} />
        </div>
      </div>
    </>
  );
}

/* ── Shared panel content ── */
function PanelContent({
  project,
  isLive,
}: {
  project: Project;
  isLive: boolean;
}) {
  return (
    <>
      {/* Header */}
      <div className="px-4 pt-5 pb-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-2 mb-2.5">
          <span
            className="text-[9px] tracking-[0.15em] px-2 py-0.5 rounded border"
            style={{
              background: `${project.color}18`,
              color: project.color,
              borderColor: `${project.color}30`,
            }}
          >
            {project.badge}
          </span>
          <span className="text-[10px] text-white/45">{project.year}</span>
        </div>
        <div className="flex items-start gap-2.5">
          <span className="text-xl mt-0.5" style={{ color: project.color }}>
            {project.icon}
          </span>
          <div>
            <h2 className="text-sm font-medium text-white/90 m-0">
              {project.title}
            </h2>
            <p className="text-[11px] text-white/50 mt-0.5 mb-0">
              {project.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="px-4 py-3.5 border-b border-white/[0.06]">
        <p className="text-[11px] text-white/65 leading-[1.7] m-0">
          {project.description}
        </p>
      </div>

      {/* Parameters */}
      <div className="px-4 py-3.5 border-b border-white/[0.06]">
        <div className="text-[9px] tracking-[0.15em] text-white/40 uppercase mb-2.5">
          Parameters
        </div>
        <div className="flex flex-col gap-2">
          {project.details.map((d) => (
            <div key={d.label} className="flex justify-between gap-2">
              <span className="text-[11px] text-white/50 shrink-0">
                {d.label}
              </span>
              <span className="text-[11px] text-white/75 font-mono text-right">
                {d.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tags / Stack */}
      <div className="px-4 py-3.5">
        <div className="text-[9px] tracking-[0.15em] text-white/40 uppercase mb-2.5">
          Stack
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-1.5 py-0.5 rounded border border-white/[0.12] text-white/55"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex-1" />

      {/* Action */}
      <div className="px-4 py-3.5 border-t border-white/[0.06]">
        {isLive ? (
          <Link
            href={`/${project.id}/index.html`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full py-2 rounded-lg text-[11px] border border-white/15 text-white/60 no-underline hover:border-white/30 hover:text-white/85 transition-all duration-150"
          >
            ↗ Open Fullscreen
          </Link>
        ) : (
          <div className="flex items-center justify-center py-2 rounded-lg text-[11px] border border-white/[0.08] text-white/30">
            Coming Soon
          </div>
        )}
      </div>
    </>
  );
}
