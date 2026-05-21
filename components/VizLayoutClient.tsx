"use client";
import { useState } from "react";
import Sidebar from "./Sidebar";

export default function VizLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <div className="vl-root">
        {sidebarOpen && (
          <div className="vl-overlay" onClick={() => setSidebarOpen(false)} />
        )}

        <div className="vl-sidebar">
          <Sidebar />
        </div>

        <div
          className={`vl-drawer ${sidebarOpen ? "vl-drawer--open" : ""}`}
          onClick={(e) => e.stopPropagation()}
        >
          <Sidebar onClose={() => setSidebarOpen(false)} />
        </div>

        <div className="vl-body">
          <div className="vl-topbar">
            <button
              className="vl-hamburger"
              onClick={() => setSidebarOpen((p) => !p)}
            >
              ☰
            </button>
            <span className="vl-topbar-label">Space Viz</span>
          </div>
          <main className="vl-main">{children}</main>
        </div>
      </div>

      <style>{`
        .vl-root {
          display: grid;
          grid-template-columns: auto 1fr;
          width: 100vw;
          height: 100vh;
          overflow: hidden;
          background: #030305;
        }
        .vl-sidebar {
          height: 100vh;
          overflow: hidden;
        }
        .vl-body {
          display: flex;
          flex-direction: column;
          min-width: 0;
          height: 100vh;
          overflow: hidden;
        }
        .vl-main {
          flex: 1;
          min-width: 0;
          min-height: 0;
          overflow: hidden;
          height: 0;
        }
        .vl-topbar {
          display: none;
          flex-shrink: 0;
        }
        .vl-drawer {
          display: none;
          position: fixed;
          top: 0;
          left: -260px;
          height: 100vh;
          z-index: 30;
          transition: left 0.25s ease;
        }
        .vl-drawer--open { left: 0; }
        .vl-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.65);
          z-index: 20;
        }
        .vl-hamburger {
          background: none;
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.5);
          font-size: 16px;
          cursor: pointer;
          padding: 5px 11px;
          border-radius: 6px;
          line-height: 1;
        }
        .vl-topbar-label {
          font-size: 12px;
          color: rgba(255,255,255,0.35);
          letter-spacing: 0.12em;
        }

        @media (max-width: 767px) {
          .vl-root { grid-template-columns: 1fr; }
          .vl-sidebar { display: none; }
          .vl-drawer { display: block; }
          .vl-overlay { display: block; }
          .vl-topbar {
            display: flex;
            align-items: center;
            gap: 12px;
            height: 48px;
            padding: 0 16px;
            background: #06070f;
            border-bottom: 1px solid rgba(255,255,255,0.06);
          }
        }
      `}</style>
    </>
  );
}
