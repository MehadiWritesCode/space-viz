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

/** Mulberry32 deterministic PRNG */
export function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash3(x: number, y: number, z: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.3) * 43758.5453;
  return s - Math.floor(s);
}

function trilinearNoise(x: number, y: number, z: number, freq: number): number {
  const xi = Math.floor(x * freq),
    yi = Math.floor(y * freq),
    zi = Math.floor(z * freq);
  const xf = x * freq - xi,
    yf = y * freq - yi,
    zf = z * freq - zi;
  const sx = xf * xf * (3 - 2 * xf),
    sy = yf * yf * (3 - 2 * yf),
    sz = zf * zf * (3 - 2 * zf);
  const v000 = hash3(xi, yi, zi),
    v100 = hash3(xi + 1, yi, zi),
    v010 = hash3(xi, yi + 1, zi),
    v110 = hash3(xi + 1, yi + 1, zi);
  const v001 = hash3(xi, yi, zi + 1),
    v101 = hash3(xi + 1, yi, zi + 1),
    v011 = hash3(xi, yi + 1, zi + 1),
    v111 = hash3(xi + 1, yi + 1, zi + 1);
  return (
    v000 * (1 - sx) * (1 - sy) * (1 - sz) +
    v100 * sx * (1 - sy) * (1 - sz) +
    v010 * (1 - sx) * sy * (1 - sz) +
    v110 * sx * sy * (1 - sz) +
    v001 * (1 - sx) * (1 - sy) * sz +
    v101 * sx * (1 - sy) * sz +
    v011 * (1 - sx) * sy * sz +
    v111 * sx * sy * sz
  );
}

export function fbm(x: number, y: number, z: number): number {
  return (
    trilinearNoise(x, y, z, 0.9) * 1.0 +
    trilinearNoise(x, y, z, 1.9) * 0.5 +
    trilinearNoise(x, y, z, 3.7) * 0.25 +
    trilinearNoise(x, y, z, 7.3) * 0.125
  );
}
