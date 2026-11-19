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
import Sidebar from "./Sidebar";

export default function VizLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="grid grid-cols-[auto_1fr] w-screen h-screen overflow-hidden bg-[#030305]">
      {/* Overlay — mobile only */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/65 z-20"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar — desktop */}
      <div className="hidden md:block h-screen overflow-hidden">
        <Sidebar />
      </div>

      {/* Drawer — mobile */}
      <div
        className={`
          md:hidden fixed top-0 h-screen z-30
          transition-[left] duration-[250ms] ease-in-out
          ${sidebarOpen ? "left-0" : "-left-[260px]"}
        `}
        onClick={(e) => e.stopPropagation()}
      >
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Body */}
      <div className="flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Topbar — mobile only */}
        <div className="md:hidden flex-shrink-0 flex items-center gap-3 h-12 px-4 bg-[#06070f] border-b border-white/[0.06]">
          <button
            className="bg-transparent border border-white/[0.12] text-white/50 text-base cursor-pointer px-2.5 py-1 rounded-md leading-none hover:border-white/25 hover:text-white/75 transition-all duration-150"
            onClick={() => setSidebarOpen((p) => !p)}
          >
            ☰
          </button>
          <span className="text-xs text-white/35 tracking-[0.12em]">
            Space Viz
          </span>
        </div>

        {/* Main — flex col so children can use flex-1 + overflow-y-auto */}
        <main className="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
