"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROJECTS } from "../data/projects";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        padding: "14px 16px 6px",
        fontSize: 10,
        letterSpacing: "0.15em",
        color: "rgba(255,255,255,0.18)",
        textTransform: "uppercase",
      }}
    >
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
      style={{
        margin: "1px 8px",
        borderRadius: 6,
        cursor: disabled ? "default" : "pointer",
        position: "relative",
        opacity: disabled ? 0.3 : 1,
        background: active ? "rgba(255,255,255,0.06)" : "transparent",
        transition: "background 0.15s",
      }}
      onMouseEnter={(e) => {
        if (!disabled && !active)
          (e.currentTarget as HTMLElement).style.background =
            "rgba(255,255,255,0.04)";
      }}
      onMouseLeave={(e) => {
        if (!active)
          (e.currentTarget as HTMLElement).style.background = "transparent";
      }}
    >
      {active && (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: "20%",
            bottom: "20%",
            width: 2,
            borderRadius: "0 2px 2px 0",
            background: color,
          }}
        />
      )}
      <div
        style={{
          padding: "9px 12px 9px 14px",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          style={{
            fontSize: 14,
            width: 18,
            textAlign: "center",
            flexShrink: 0,
            color: active ? color : "rgba(255,255,255,0.25)",
            transition: "color 0.15s",
          }}
        >
          {icon}
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: "0.02em",
              color: active
                ? "rgba(255,255,255,0.9)"
                : "rgba(255,255,255,0.45)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 11,
              marginTop: 1,
              color: active
                ? "rgba(255,255,255,0.35)"
                : "rgba(255,255,255,0.2)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {sub}
          </div>
        </div>
        {badge && (
          <div
            style={{
              fontSize: 9,
              letterSpacing: "0.08em",
              padding: "2px 6px",
              borderRadius: 3,
              whiteSpace: "nowrap",
              flexShrink: 0,
              border: `1px solid ${active ? color + "40" : "rgba(255,255,255,0.08)"}`,
              background: active ? color + "18" : "transparent",
              color: active ? color : "rgba(255,255,255,0.2)",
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
    <Link href={href} style={{ textDecoration: "none", display: "block" }}>
      {inner}
    </Link>
  );
}

export default function Sidebar({ onClose }: { onClose?: () => void }) {
  const path = usePathname();

  return (
    <aside
      style={{
        width: 240,
        minWidth: 240,
        height: "100vh",
        background: "#06070f",
        borderRight: "1px solid rgba(255,255,255,0.06)",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        zIndex: 10,
      }}
    >
      {/* HEADER */}
      <div
        style={{
          padding: "20px 16px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div
            style={{
              fontSize: 10,
              letterSpacing: "0.3em",
              color: "rgba(255,255,255,0.12)",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            Space Viz
          </div>
          <div
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.25)",
              letterSpacing: "0.05em",
            }}
          >
            Interactive Astrophysics
          </div>
        </div>

        {/* Mobile close button — শুধু onClose থাকলে দেখাবে */}
        {onClose && (
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.4)",
              fontSize: 14,
              cursor: "pointer",
              padding: "3px 8px",
              borderRadius: 5,
              lineHeight: 1,
              flexShrink: 0,
              marginTop: 2,
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* NAV */}
      <nav style={{ flex: 1, overflowY: "auto", paddingBottom: 12 }}>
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
      </nav>

      {/* FOOTER */}
      <div
        style={{
          padding: "12px 16px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          fontSize: 10,
          color: "rgba(255,255,255,0.15)",
          letterSpacing: "0.08em",
          lineHeight: 2,
        }}
      >
        Next.js · Three.js · GLSL
        <br />
        {new Date().getFullYear()} · Space Viz Portfolio
      </div>
    </aside>
  );
}
