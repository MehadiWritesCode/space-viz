"use client";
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
        className="detail-desktop"
        style={{
          width: collapsed ? 0 : "clamp(220px, 25vw, 288px)",
          minWidth: collapsed ? 0 : "clamp(220px, 25vw, 288px)",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#06070d",
          borderRight: "1px solid rgba(255,255,255,0.06)",
          overflowY: "auto",
          overflowX: "hidden",
          transition: "width 0.2s ease, min-width 0.2s ease",
          position: "relative",
          flexShrink: 0,
        }}
      >
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            position: "absolute",
            top: 12,
            right: collapsed ? -28 : 8,
            width: 20,
            height: 20,
            background: "#06070d",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 4,
            color: "rgba(255,255,255,0.3)",
            cursor: "pointer",
            fontSize: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            transition: "right 0.2s ease",
          }}
        >
          {collapsed ? "›" : "‹"}
        </button>

        {!collapsed && <PanelContent project={project} isLive={isLive} />}
      </aside>

      {/* ── MOBILE: FAB button ── */}
      <button
        className="detail-fab"
        onClick={() => setMobileOpen(true)}
        style={{
          position: "fixed",
          bottom: 20,
          right: 20,
          zIndex: 40,
          background: project.color,
          border: "none",
          borderRadius: "50%",
          width: 44,
          height: 44,
          fontSize: 18,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 4px 20px ${project.color}55`,
        }}
      >
        ℹ
      </button>

      {/* ── MOBILE: Slide-up panel ── */}
      {mobileOpen && (
        <div
          className="detail-mobile-overlay"
          onClick={() => setMobileOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            zIndex: 45,
          }}
        />
      )}
      <div
        className="detail-mobile-panel"
        style={{
          transform: mobileOpen ? "translateY(0)" : "translateY(100%)",
        }}
      >
        {/* Handle + close */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 16px 0",
          }}
        >
          <div
            style={{
              width: 36,
              height: 4,
              borderRadius: 2,
              background: "rgba(255,255,255,0.15)",
              margin: "0 auto",
            }}
          />
          <button
            onClick={() => setMobileOpen(false)}
            style={{
              background: "none",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.45)",
              fontSize: 13,
              cursor: "pointer",
              padding: "3px 9px",
              borderRadius: 5,
              lineHeight: 1,
            }}
          >
            ✕
          </button>
        </div>
        <div style={{ overflowY: "auto", flex: 1 }}>
          <PanelContent project={project} isLive={isLive} />
        </div>
      </div>

      <style>{`
        .detail-fab { display: none; }
        .detail-mobile-panel {
          display: none;
          position: fixed;
          bottom: 0; left: 0; right: 0;
          height: 75vh;
          background: #06070d;
          border-radius: 16px 16px 0 0;
          border-top: 1px solid rgba(255,255,255,0.08);
          z-index: 50;
          flex-direction: column;
          transition: transform 0.3s ease;
        }

        @media (max-width: 767px) {
          .detail-desktop { display: none !important; }
          .detail-fab { display: flex; }
          .detail-mobile-panel { display: flex; }
        }
      `}</style>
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
      <div
        style={{
          padding: "20px 16px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 10,
          }}
        >
          <span
            style={{
              fontSize: 9,
              letterSpacing: "0.15em",
              padding: "3px 8px",
              borderRadius: 4,
              background: `${project.color}18`,
              color: project.color,
              border: `1px solid ${project.color}30`,
            }}
          >
            {project.badge}
          </span>
          <span style={{ fontSize: 10, color: "rgba(255,255,255,0.2)" }}>
            {project.year}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
          <span style={{ fontSize: 20, color: project.color, marginTop: 2 }}>
            {project.icon}
          </span>
          <div>
            <h2
              style={{
                fontSize: 14,
                fontWeight: 500,
                color: "rgba(255,255,255,0.85)",
                margin: 0,
              }}
            >
              {project.title}
            </h2>
            <p
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.3)",
                margin: "2px 0 0",
              }}
            >
              {project.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div
        style={{
          padding: "14px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <p
          style={{
            fontSize: 11,
            color: "rgba(255,255,255,0.45)",
            lineHeight: 1.65,
            margin: 0,
          }}
        >
          {project.description}
        </p>
      </div>

      {/* Parameters */}
      <div
        style={{
          padding: "14px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            fontSize: 9,
            letterSpacing: "0.15em",
            color: "rgba(255,255,255,0.18)",
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          Parameters
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {project.details.map((d) => (
            <div
              key={d.label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.28)",
                  flexShrink: 0,
                }}
              >
                {d.label}
              </span>
              <span
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.55)",
                  fontFamily: "monospace",
                  textAlign: "right",
                }}
              >
                {d.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div style={{ padding: "14px 16px" }}>
        <div
          style={{
            fontSize: 9,
            letterSpacing: "0.15em",
            color: "rgba(255,255,255,0.18)",
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          Stack
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 10,
                padding: "3px 7px",
                borderRadius: 4,
                border: "1px solid rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.32)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div style={{ flex: 1 }} />

      {/* Action */}
      <div
        style={{
          padding: "14px 16px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {isLive ? (
          <Link
            href={`/${project.id}/index.html`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              padding: "8px",
              borderRadius: 8,
              fontSize: 11,
              border: "1px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.45)",
              textDecoration: "none",
            }}
          >
            ↗ Open Fullscreen
          </Link>
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "8px",
              borderRadius: 8,
              fontSize: 11,
              border: "1px solid rgba(255,255,255,0.06)",
              color: "rgba(255,255,255,0.18)",
            }}
          >
            Coming Soon
          </div>
        )}
      </div>
    </>
  );
}
