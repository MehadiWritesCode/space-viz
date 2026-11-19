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

import { CosmicNode, VoidCandidate } from "../types/cosmicTypes";
import { mulberry32, fbm } from "../utils/noiseUtils";

export const SIZE = 20;
export const CONNECT_R = 5.2;

export function generateCosmicData() {
  const rng = mulberry32(0xdeadbeef);

  function sampleMass() {
    const u = 0.05 + rng() * 0.95;
    return Math.pow(u, 2.8);
  }

  // ── Generate nodes ──────────────────────────────────────────────────
  const nodes: CosmicNode[] = [];
  const ATTEMPTS = 8000;
  const MIN_NODE_SEP = 1.2;

  for (let a = 0; a < ATTEMPTS && nodes.length < 180; a++) {
    const x = (rng() - 0.5) * SIZE,
      y = (rng() - 0.5) * SIZE,
      z = (rng() - 0.5) * SIZE;
    const r2 = x * x + y * y + z * z;
    const radialFalloff = Math.exp(-r2 / (SIZE * SIZE * 0.22));
    const density = fbm(x, y, z);
    const threshold = 0.62 + rng() * 0.22;
    if (density * radialFalloff < threshold * 0.38) continue;
    let tooClose = false;
    for (const n of nodes) {
      const dx = n.x - x,
        dy = n.y - y,
        dz = n.z - z;
      if (dx * dx + dy * dy + dz * dz < MIN_NODE_SEP * MIN_NODE_SEP) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;
    const rawMass = sampleMass();
    const finalMass = rawMass * density * 2.2;
    nodes.push({ x, y, z, mass: Math.max(0.05, Math.min(3.0, finalMass)) });
  }

  // ── Generate voids ──────────────────────────────────────────────────
  const voidCandidates: VoidCandidate[] = [];
  for (let v = 0; v < 600 && voidCandidates.length < 14; v++) {
    const vx = (rng() - 0.5) * SIZE * 0.95,
      vy = (rng() - 0.5) * SIZE * 0.95,
      vz = (rng() - 0.5) * SIZE * 0.95;
    const density = fbm(vx, vy, vz);
    if (density > 0.52) continue;
    let nearestNodeDist = 999;
    for (const n of nodes) {
      const dx = n.x - vx,
        dy = n.y - vy,
        dz = n.z - vz;
      nearestNodeDist = Math.min(
        nearestNodeDist,
        Math.sqrt(dx * dx + dy * dy + dz * dz),
      );
    }
    if (nearestNodeDist < 2.2) continue;
    const vr = 1.2 + (1.0 - density) * 3.5;
    let overlaps = false;
    for (const vc of voidCandidates) {
      const dx = vc.x - vx,
        dy = vc.y - vy,
        dz = vc.z - vz;
      if (Math.sqrt(dx * dx + dy * dy + dz * dz) < (vc.r + vr) * 0.65) {
        overlaps = true;
        break;
      }
    }
    if (overlaps) continue;
    voidCandidates.push({ x: vx, y: vy, z: vz, r: vr, density });
  }

  // ── Generate filament connections ───────────────────────────────────
  const connected = new Set<string>();
  const nodeConnCount = new Array(nodes.length).fill(0);
  const MAX_CONN = 5;
  const SEG = 50;

  const filamentSegments: Array<{
    aiIdx: number;
    biIdx: number;
    dist: number;
    points: number[];
    t: number[];
    wobble: number[];
    phase: number[];
    bright: number[];
  }> = [];

  for (let ai = 0; ai < nodes.length; ai++) {
    const cands: { bi: number; dist: number }[] = [];
    for (let bi = ai + 1; bi < nodes.length; bi++) {
      const dx = nodes[bi].x - nodes[ai].x,
        dy = nodes[bi].y - nodes[ai].y,
        dz = nodes[bi].z - nodes[ai].z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist <= CONNECT_R) cands.push({ bi, dist });
    }
    cands.sort((a, b) => a.dist - b.dist);

    for (const { bi, dist } of cands) {
      if (nodeConnCount[ai] >= MAX_CONN || nodeConnCount[bi] >= MAX_CONN)
        continue;
      const key = `${ai}_${bi}`;
      if (connected.has(key)) continue;
      connected.add(key);
      nodeConnCount[ai]++;
      nodeConnCount[bi]++;

      const na = nodes[ai],
        nb = nodes[bi];
      const mx = (na.x + nb.x) * 0.5,
        my = (na.y + nb.y) * 0.5,
        mz = (na.z + nb.z) * 0.5;
      const perpScale = dist * 0.08;
      const px = (rng() - 0.5) * perpScale,
        py = (rng() - 0.5) * perpScale,
        pz = (rng() - 0.5) * perpScale;
      const phase = rng() * Math.PI * 2,
        wobble = 0.2 + rng() * 0.6;
      const bright = Math.min(1.0, (na.mass + nb.mass) * 0.35);

      const points: number[] = [],
        tArr: number[] = [],
        wobArr: number[] = [],
        phArr: number[] = [],
        brArr: number[] = [];
      for (let s = 0; s <= SEG; s++) {
        const t = s / SEG,
          t1 = 1 - t;
        const bx = t1 * t1 * na.x + 2 * t1 * t * (mx + px) + t * t * nb.x;
        const by = t1 * t1 * na.y + 2 * t1 * t * (my + py) + t * t * nb.y;
        const bz = t1 * t1 * na.z + 2 * t1 * t * (mz + pz) + t * t * nb.z;
        points.push(bx, by, bz);
        tArr.push(t);
        wobArr.push(wobble);
        phArr.push(phase);
        brArr.push(bright);
      }
      filamentSegments.push({
        aiIdx: ai,
        biIdx: bi,
        dist,
        points,
        t: tArr,
        wobble: wobArr,
        phase: phArr,
        bright: brArr,
      });
    }
  }

  return { nodes, voidCandidates, connected, filamentSegments, rng };
}

export function isQuasar(n: CosmicNode) {
  return n.mass > 2.2;
}
