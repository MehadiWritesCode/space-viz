export interface CosmicNode {
  x: number;
  y: number;
  z: number;
  mass: number;
}

export interface VoidCandidate {
  x: number;
  y: number;
  z: number;
  r: number;
  density: number;
}

export type ViewMode = "all" | "fil" | "nod" | "void";

export type TooltipType = "QUASAR" | "CLUSTER" | "VOID";

export interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  type: TooltipType;
  mass?: number;
}
