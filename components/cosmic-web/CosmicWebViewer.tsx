"use client";

import { useState, useRef, useCallback } from "react";
import dynamic from "next/dynamic";

import { ViewMode, TooltipState } from "./types/cosmicTypes";
import { ControlPanel } from "./ControlPanel";
import { NodeTooltip } from "./NodeTooltip";
import { TopBar } from "./ui/Topbar";

// Dynamic import to prevent SSR — Three.js needs browser globals
const ThreeCanvas = dynamic(
  () => import("./ThreeCanvas").then((m) => ({ default: m.ThreeCanvas })),
  { ssr: false },
);

export function CosmicWebViewer() {
  const [mode, setMode] = useState<ViewMode>("all");
  const [zoom, setZoom] = useState(1.0);
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    type: "CLUSTER",
  });

  // Refs to expose zoom controls from ThreeCanvas to ControlPanel
  const zoomInRef = useRef<(() => void) | null>(null);
  const zoomOutRef = useRef<(() => void) | null>(null);

  const handleZoomIn = useCallback(() => zoomInRef.current?.(), []);
  const handleZoomOut = useCallback(() => zoomOutRef.current?.(), []);

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden font-mono">
      {/* Three.js canvas — behind everything */}
      <ThreeCanvas
        mode={mode}
        onTooltip={setTooltip}
        onZoomChange={setZoom}
        zoomInRef={zoomInRef}
        zoomOutRef={zoomOutRef}
      />

      {/* UI overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <TopBar />
        {/* ControlPanel has pointer-events on buttons, so re-enable there */}
        <div className="absolute inset-0 pointer-events-none [&>*]:pointer-events-auto">
          <ControlPanel
            mode={mode}
            zoom={zoom}
            onModeChange={setMode}
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
          />
        </div>
      </div>

      {/* Tooltip — outside overlay so fixed positioning works */}
      <NodeTooltip state={tooltip} />
    </div>
  );
}
