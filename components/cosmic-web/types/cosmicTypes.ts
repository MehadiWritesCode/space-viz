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
