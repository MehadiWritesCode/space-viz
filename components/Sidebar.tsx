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
import { usePathname } from "next/navigation";
import { PROJECTS } from "../data/projects";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-4 pt-3.5 pb-1.5 text-[10px] tracking-[0.15em] text-white/40 uppercase">
      {children}
    </div>
  );
}

function NavItem({
  href,
  active,
  icon,
  title,
  sub,
  color,
  badge,
  disabled = false,
}: {
  href: string;
  active: boolean;
  icon: string;
  title: string;
  sub: string;
  color: string;
  badge?: string;
  disabled?: boolean;
}) {
  const inner = (
    <div
      className={`
        mx-2 my-px rounded-md relative transition-colors duration-150
        ${disabled ? "opacity-40 cursor-default" : "cursor-pointer"}
        ${active ? "bg-white/[0.06]" : "bg-transparent hover:bg-white/[0.04]"}
      `}
    >
      {active && (
        <div
          className="absolute left-0 top-[20%] bottom-[20%] w-0.5 rounded-r-sm"
          style={{ background: color }}
        />
      )}
      <div className="px-3 py-[9px] pl-3.5 flex items-center gap-2.5">
        <span
          className="text-sm w-[18px] text-center shrink-0 transition-colors duration-150"
          style={{ color: active ? color : "rgba(255,255,255,0.5)" }}
        >
          {icon}
        </span>
        <div className="flex-1 min-w-0">
          <div
            className="text-xs font-medium tracking-[0.02em] truncate"
            style={{
              color: active
                ? "rgba(255,255,255,0.95)"
                : "rgba(255,255,255,0.7)",
            }}
          >
            {title}
          </div>
          <div
            className="text-[11px] mt-px truncate"
            style={{
              color: active
                ? "rgba(255,255,255,0.5)"
                : "rgba(255,255,255,0.38)",
            }}
          >
            {sub}
          </div>
        </div>
        {badge && (
          <div
            className="text-[9px] tracking-[0.08em] px-1.5 py-0.5 rounded-[3px] whitespace-nowrap shrink-0 border"
            style={{
              borderColor: active ? color + "40" : "rgba(255,255,255,0.15)",
              background: active ? color + "18" : "transparent",
              color: active ? color : "rgba(255,255,255,0.45)",
            }}
          >
            {badge}
          </div>
        )}
      </div>
    </div>
  );

  if (disabled) return inner;
  return (
    <Link href={href} className="no-underline block">
      {inner}
    </Link>
  );
}

export default function Sidebar({ onClose }: { onClose?: () => void }) {
  const path = usePathname();

  return (
    <aside className="w-60 min-w-[240px] h-screen bg-[#06070f] border-r border-white/[0.06] flex flex-col relative z-10">
      {/* HEADER */}
      <div className="px-4 pt-5 pb-4 border-b border-white/[0.06] flex items-start justify-between">
        <div>
          <div className="text-[10px] tracking-[0.3em] text-white/40 uppercase mb-1">
            Space Viz
          </div>
          <div className="text-[11px] text-white/55 tracking-[0.05em]">
            Interactive Astrophysics
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="bg-transparent border border-white/20 text-white/60 text-sm cursor-pointer px-2 py-0.5 rounded-[5px] leading-none shrink-0 mt-0.5 hover:border-white/40 hover:text-white/90 transition-all duration-150"
          >
            ✕
          </button>
        )}
      </div>

      {/* NAV */}
      <nav className="flex-1 overflow-y-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <SectionLabel>Overview</SectionLabel>
        <NavItem
          href="/viz"
          active={path === "/viz"}
          icon="⊞"
          title="All Projects"
          sub="Overview grid"
          color="#4a5a9a"
        />
        <SectionLabel>Live Demos</SectionLabel>
        {PROJECTS.filter((p) => p.status === "live").map((p) => (
          <NavItem
            key={p.id}
            href={`/viz/${p.id}`}
            active={path === `/viz/${p.id}`}
            icon={p.icon}
            title={p.title}
            sub={p.subtitle}
            color={p.color}
            badge={p.tags[0]}
          />
        ))}
        <SectionLabel>Coming Soon</SectionLabel>
        {PROJECTS.filter((p) => p.status !== "live").map((p) => (
          <NavItem
            key={p.id}
            href={`/viz/${p.id}`}
            active={false}
            icon={p.icon}
            title={p.title}
            sub={p.subtitle}
            color={p.color}
            badge={p.tags[0]}
            disabled
          />
        ))}
      </nav>

      {/* FOOTER */}
      <div className="px-4 py-4 border-t border-white/[0.06] flex flex-col gap-3">
        {/* Made by */}
        <div className="flex flex-col gap-0.5">
          <span className="text-[9px] tracking-[0.15em] text-white/25 uppercase">
            Made by
          </span>
          <span className="text-[11px] text-white/70 tracking-[0.03em] font-medium">
            Md. Mehadi Hasan
          </span>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-2">
          <Link
            href="https://github.com/MehadiWritesCode"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-7 h-7 rounded border border-white/[0.1] text-white/40 hover:text-white/80 hover:border-white/25 transition-all duration-150 no-underline"
            title="GitHub"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
          </Link>

          <Link
            href="https://www.facebook.com/share/1X5S7i4PHW/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-7 h-7 rounded border border-white/[0.1] text-white/40 hover:text-white/80 hover:border-white/25 transition-all duration-150 no-underline"
            title="Facebook"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.269h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
            </svg>
          </Link>

          <Link
            href="https://www.linkedin.com/in/mehadi-hasan-4476b1392/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-7 h-7 rounded border border-white/[0.1] text-white/40 hover:text-white/80 hover:border-white/25 transition-all duration-150 no-underline"
            title="LinkedIn"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </Link>
        </div>

        {/* Copyright */}
        <div className="text-[9px] text-white/40 tracking-[0.08em]">
          © {new Date().getFullYear()} Space-Viz
        </div>
      </div>
    </aside>
  );
}
