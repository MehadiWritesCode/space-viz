"use client";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";

export default function VizPage() {
  return (
    <div
      style={{
        flex: 1,
        overflowY: "auto",
        padding: "32px 28px",
        background: "#06070f",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.18)",
            textTransform: "uppercase",
            marginBottom: 6,
          }}
        >
          Space Viz
        </div>
        <h1
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: "rgba(255,255,255,0.82)",
          }}
        >
          All Visualizations
        </h1>
        <p
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.28)",
            marginTop: 4,
          }}
        >
          {PROJECTS.filter((p) => p.status === "live").length} live ·{" "}
        </p>
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 12,
        }}
      >
        {PROJECTS.map((project) => {
          const isLive = project.status === "live";

          const card = (
            <div
              style={{
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.07)",
                background: "#0a0b14",
                padding: 20,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                opacity: isLive ? 1 : 0.45,
                cursor: isLive ? "pointer" : "default",
                transition: "border-color 0.15s, background 0.15s",
              }}
              onMouseEnter={(e) => {
                if (!isLive) return;
                (e.currentTarget as HTMLElement).style.background = "#0d0e1a";
                (e.currentTarget as HTMLElement).style.borderColor =
                  project.color + "44";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#0a0b14";
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(255,255,255,0.07)";
              }}
            >
              {/* Top row */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <span style={{ fontSize: 22, color: project.color }}>
                  {project.icon}
                </span>
                <span
                  style={{
                    fontSize: 9,
                    letterSpacing: "0.12em",
                    padding: "3px 8px",
                    borderRadius: 4,
                    border: `1px solid ${isLive ? project.color + "35" : "rgba(255,255,255,0.08)"}`,
                    background: isLive ? project.color + "15" : "transparent",
                    color: isLive ? project.color : "rgba(255,255,255,0.25)",
                  }}
                >
                  {project.badge}
                </span>
              </div>

              {/* Title */}
              <div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.85)",
                    marginBottom: 3,
                  }}
                >
                  {project.title}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: "rgba(255,255,255,0.3)",
                  }}
                >
                  {project.subtitle}
                </div>
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.4)",
                  lineHeight: 1.6,
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {project.description}
              </p>

              {/* Tags */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 5,
                  marginTop: "auto",
                }}
              >
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: 10,
                      padding: "2px 7px",
                      borderRadius: 3,
                      border: "1px solid rgba(255,255,255,0.07)",
                      color: "rgba(255,255,255,0.3)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                  paddingTop: 12,
                }}
              >
                <span
                  style={{
                    fontSize: 10,
                    color: "rgba(255,255,255,0.2)",
                    fontFamily: "monospace",
                  }}
                >
                  {project.tech}
                </span>
                <span
                  style={{
                    fontSize: 10,
                    color: isLive ? project.color : "rgba(255,255,255,0.2)",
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
              style={{ textDecoration: "none" }}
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
