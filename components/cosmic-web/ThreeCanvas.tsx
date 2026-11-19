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

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  EffectComposer,
  RenderPass,
  BloomEffect,
  EffectPass,
} from "postprocessing";

import {
  voidVert,
  voidFrag,
  filamentVert,
  filamentFrag,
  sheetVert,
  sheetFrag,
  nodeVert,
  nodeFrag,
  haloVert,
  haloFrag,
  dmVert,
  dmFrag,
  streamVert,
  streamFrag,
} from "./data/shaderStrings";
import { TooltipState, ViewMode } from "./types/cosmicTypes";
import { useOrbitCamera } from "./hooks/useOrbitCamera";
import { CONNECT_R, generateCosmicData, isQuasar } from "./data/cosmicData";
import { mulberry32 } from "./utils/noiseUtils";

interface ThreeCanvasProps {
  mode: ViewMode;
  onTooltip: (state: TooltipState) => void;
  onZoomChange: (zoom: number) => void;
  zoomInRef: React.RefObject<(() => void) | null>;
  zoomOutRef: React.RefObject<(() => void) | null>;
}

export function ThreeCanvas({
  mode,
  onTooltip,
  onZoomChange,
  zoomInRef,
  zoomOutRef,
}: ThreeCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const composerRef = useRef<any>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rafRef = useRef<number>(0);
  const isDragging = useRef(false);
  const modeRef = useRef<ViewMode>(mode);

  // Layer object refs for mode control
  const layersRef = useRef<{
    filamentPoints?: THREE.Points;
    sheetPoints?: THREE.Points;
    streamPoints?: THREE.Points;
    nodePoints?: THREE.Points;
    dmPoints?: THREE.Points;
    voidMeshes?: THREE.Mesh[];
  }>({});

  const { getCamPos, tick, zoomIn, zoomOut } = useOrbitCamera(wrapRef, {
    onZoomChange,
  });

  // Expose zoom controls to parent
  useEffect(() => {
    zoomInRef.current = zoomIn;
  }, [zoomIn, zoomInRef]);
  useEffect(() => {
    zoomOutRef.current = zoomOut;
  }, [zoomOut, zoomOutRef]);

  // Update mode ref
  useEffect(() => {
    modeRef.current = mode;
    const {
      filamentPoints,
      sheetPoints,
      streamPoints,
      nodePoints,
      dmPoints,
      voidMeshes,
    } = layersRef.current;
    if (!filamentPoints) return;
    filamentPoints.visible = mode === "all" || mode === "fil";
    sheetPoints!.visible = mode === "all" || mode === "fil";
    streamPoints!.visible = mode === "all" || mode === "fil";
    nodePoints!.visible = mode === "all" || mode === "nod";
    dmPoints!.visible = mode === "all" || mode === "nod";
    voidMeshes?.forEach((v) => {
      v.visible = mode === "all" || mode === "void";
    });
  }, [mode]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    // ── Renderer ──────────────────────────────────────────────────────
    const W = wrap.clientWidth,
      H = wrap.clientHeight;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.2 : 2),
    );
    renderer.setClearColor(0x000000, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    wrap.insertBefore(renderer.domElement, wrap.firstChild);
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    const camera = new THREE.PerspectiveCamera(50, W / H, 0.01, 5000);
    cameraRef.current = camera;

    // ── Resize ────────────────────────────────────────────────────────
    const onResize = () => {
      const nW = wrap.clientWidth,
        nH = wrap.clientHeight;
      renderer.setSize(nW, nH);
      composerRef.current?.setSize(nW, nH);
      camera.aspect = nW / nH;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    // ── Generate data ─────────────────────────────────────────────────
    const { nodes, voidCandidates, connected, filamentSegments } =
      generateCosmicData();
    const rng2 = mulberry32(0xdeadbeef + 1);

    // ── Background stars ──────────────────────────────────────────────
    const isMobile = window.innerWidth < 768;
    const NS_STAR = isMobile ? 5000 : 16000;
    const sp = new Float32Array(NS_STAR * 3),
      sc = new Float32Array(NS_STAR * 3);
    for (let i = 0; i < NS_STAR; i++) {
      const r = 120 + rng2() * 500,
        t = rng2() * Math.PI * 2,
        ph = Math.acos(2 * rng2() - 1);
      sp[i * 3] = r * Math.sin(ph) * Math.cos(t);
      sp[i * 3 + 1] = r * Math.sin(ph) * Math.sin(t);
      sp[i * 3 + 2] = r * Math.cos(ph);
      const sv = rng2(),
        br = 0.15 + rng2() * 0.3;
      if (sv < 0.6) {
        sc[i * 3] = 0.5 * br;
        sc[i * 3 + 1] = 0.65 * br;
        sc[i * 3 + 2] = br;
      } else if (sv < 0.85) {
        sc[i * 3] = br;
        sc[i * 3 + 1] = 0.88 * br;
        sc[i * 3 + 2] = 0.5 * br;
      } else {
        sc[i * 3] = br;
        sc[i * 3 + 1] = 0.35 * br;
        sc[i * 3 + 2] = 0.1 * br;
      }
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(sc, 3));
    scene.add(
      new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({
          size: 0.1,
          vertexColors: true,
          sizeAttenuation: true,
        }),
      ),
    );

    // ── Voids ─────────────────────────────────────────────────────────
    const voidMats: THREE.ShaderMaterial[] = [];
    const voidMeshes: THREE.Mesh[] = [];
    for (const vc of voidCandidates) {
      const mat = new THREE.ShaderMaterial({
        uniforms: { uT: { value: 0 } },
        vertexShader: voidVert,
        fragmentShader: voidFrag,
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(vc.r, 24, 24), mat);
      mesh.position.set(vc.x, vc.y, vc.z);
      scene.add(mesh);
      voidMats.push(mat);
      voidMeshes.push(mesh);
    }

    // ── Filaments ─────────────────────────────────────────────────────
    const filVerts: number[] = [],
      filT: number[] = [],
      filW: number[] = [];
    const filPhase: number[] = [],
      filDist: number[] = [],
      filBright: number[] = [];
    for (const seg of filamentSegments) {
      filVerts.push(...seg.points);
      filT.push(...seg.t);
      filW.push(...seg.wobble);
      filPhase.push(...seg.phase);
      filDist.push(...seg.t.map(() => seg.dist));
      filBright.push(...seg.bright);
    }
    const filGeo = new THREE.BufferGeometry();
    filGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(filVerts, 3),
    );
    filGeo.setAttribute("aT", new THREE.Float32BufferAttribute(filT, 1));
    filGeo.setAttribute("aW", new THREE.Float32BufferAttribute(filW, 1));
    filGeo.setAttribute(
      "aPhase",
      new THREE.Float32BufferAttribute(filPhase, 1),
    );
    filGeo.setAttribute("aDist", new THREE.Float32BufferAttribute(filDist, 1));
    filGeo.setAttribute(
      "aBright",
      new THREE.Float32BufferAttribute(filBright, 1),
    );
    const filamentMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: filamentVert,
      fragmentShader: filamentFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const filamentPoints = new THREE.Points(filGeo, filamentMat);
    scene.add(filamentPoints);

    // ── Sheet particles ───────────────────────────────────────────────
    const NS = isMobile ? 25000 : 70000;
    const sv2 = new Float32Array(NS * 3),
      sf = new Float32Array(NS),
      spArr = new Float32Array(NS);
    let si = 0;
    for (const key of connected) {
      if (si >= NS) break;
      const [ai, bi] = key.split("_").map(Number);
      const na = nodes[ai],
        nb = nodes[bi];
      const dx = nb.x - na.x,
        dy = nb.y - na.y,
        dz = nb.z - na.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const nPts = Math.floor((NS / connected.size) * 1.5);
      for (let p = 0; p < nPts && si < NS; p++) {
        const t = rng2(),
          spread = (0.3 + rng2() * 0.5) * (dist * 0.12);
        sv2[si * 3] = na.x + dx * t + (rng2() - 0.5) * spread;
        sv2[si * 3 + 1] = na.y + dy * t + (rng2() - 0.5) * spread * 0.35;
        sv2[si * 3 + 2] = na.z + dz * t + (rng2() - 0.5) * spread;
        sf[si] = 0.1 + rng2() * 0.4;
        spArr[si] = rng2() * Math.PI * 2;
        si++;
      }
    }
    const sheetGeo = new THREE.BufferGeometry();
    sheetGeo.setAttribute("position", new THREE.Float32BufferAttribute(sv2, 3));
    sheetGeo.setAttribute("aFade", new THREE.Float32BufferAttribute(sf, 1));
    sheetGeo.setAttribute("aPhase", new THREE.Float32BufferAttribute(spArr, 1));
    const sheetMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: sheetVert,
      fragmentShader: sheetFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sheetPoints = new THREE.Points(sheetGeo, sheetMat);
    scene.add(sheetPoints);

    // ── Nodes ─────────────────────────────────────────────────────────
    const nv = new Float32Array(nodes.length * 3);
    const nm = new Float32Array(nodes.length),
      nph = new Float32Array(nodes.length),
      nqsr = new Float32Array(nodes.length);
    for (let i = 0; i < nodes.length; i++) {
      nv[i * 3] = nodes[i].x;
      nv[i * 3 + 1] = nodes[i].y;
      nv[i * 3 + 2] = nodes[i].z;
      nm[i] = nodes[i].mass;
      nph[i] = rng2() * Math.PI * 2;
      nqsr[i] = isQuasar(nodes[i]) ? 1 : 0;
    }
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute("position", new THREE.Float32BufferAttribute(nv, 3));
    nodeGeo.setAttribute("aMass", new THREE.Float32BufferAttribute(nm, 1));
    nodeGeo.setAttribute("aPhase", new THREE.Float32BufferAttribute(nph, 1));
    nodeGeo.setAttribute(
      "aIsQuasar",
      new THREE.Float32BufferAttribute(nqsr, 1),
    );
    const nodeMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: nodeVert,
      fragmentShader: nodeFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    scene.add(nodePoints);

    // ── Node halos ────────────────────────────────────────────────────
    const haloMats: THREE.ShaderMaterial[] = [];
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (n.mass < 0.65) continue;
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uT: { value: 0 },
          uMass: { value: n.mass },
          uIsQuasar: { value: isQuasar(n) ? 1 : 0 },
        },
        vertexShader: haloVert,
        fragmentShader: haloFrag,
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.12 + n.mass * 0.18, 16, 16),
        mat,
      );
      mesh.position.set(n.x, n.y, n.z);
      scene.add(mesh);
      haloMats.push(mat);
    }

    // ── Dark matter halos ─────────────────────────────────────────────
    const NPH = isMobile ? 6000 : 20000;
    const dmV: number[] = [],
      dmR: number[] = [],
      dmP: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const np = Math.ceil(((NPH * (0.2 + n.mass * 0.8)) / nodes.length) * 1.8);
      for (let p = 0; p < np; p++) {
        const r = Math.pow(rng2(), 0.38) * 0.9,
          theta = rng2() * Math.PI * 2,
          phi = Math.acos(2 * rng2() - 1);
        dmV.push(
          n.x + r * Math.sin(phi) * Math.cos(theta),
          n.y + r * Math.sin(phi) * Math.sin(theta),
          n.z + r * Math.cos(phi),
        );
        dmR.push(r);
        dmP.push(rng2() * Math.PI * 2);
      }
    }
    const dmGeo = new THREE.BufferGeometry();
    dmGeo.setAttribute("position", new THREE.Float32BufferAttribute(dmV, 3));
    dmGeo.setAttribute("aR", new THREE.Float32BufferAttribute(dmR, 1));
    dmGeo.setAttribute("aPhase", new THREE.Float32BufferAttribute(dmP, 1));
    const dmMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: dmVert,
      fragmentShader: dmFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dmPoints = new THREE.Points(dmGeo, dmMat);
    scene.add(dmPoints);

    // ── Baryon streams ────────────────────────────────────────────────
    const strmV: number[] = [],
      strmT: number[] = [],
      strmPh: number[] = [];
    let streamCount = 0;
    for (const key of connected) {
      if (streamCount > 100) break;
      const [ai, bi] = key.split("_").map(Number);
      const na = nodes[ai],
        nb = nodes[bi];
      const dx = nb.x - na.x,
        dy = nb.y - na.y,
        dz = nb.z - na.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist > CONNECT_R * 0.6 || rng2() > 0.5) continue;
      const ph = rng2(),
        S2 = 32;
      for (let s = 0; s <= S2; s++) {
        const t = s / S2;
        strmV.push(na.x + dx * t, na.y + dy * t, na.z + dz * t);
        strmT.push(t);
        strmPh.push(ph);
      }
      streamCount++;
    }
    const strmGeo = new THREE.BufferGeometry();
    strmGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(strmV, 3),
    );
    strmGeo.setAttribute("aT", new THREE.Float32BufferAttribute(strmT, 1));
    strmGeo.setAttribute("aPhase", new THREE.Float32BufferAttribute(strmPh, 1));
    const strmMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: streamVert,
      fragmentShader: streamFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const streamPoints = new THREE.Points(strmGeo, strmMat);
    scene.add(streamPoints);

    // Store layer refs
    layersRef.current = {
      filamentPoints,
      sheetPoints,
      streamPoints,
      nodePoints,
      dmPoints,
      voidMeshes,
    };

    // ── Post-processing (postprocessing package) ───────────────────────
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(
      new EffectPass(
        camera,
        new BloomEffect({
          intensity: 1.2,
          luminanceThreshold: 0.1,
          luminanceSmoothing: 0.4,
          mipmapBlur: true,
        }),
      ),
    );
    composerRef.current = composer;

    // ── Raycasting / tooltip ──────────────────────────────────────────
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points!.threshold = 0.35;
    const mouse = new THREE.Vector2();
    let tooltipHideTimer: ReturnType<typeof setTimeout> | null = null;

    const onMouseMove = (e: MouseEvent) => {
      if (isDragging.current) {
        onTooltip({ visible: false, x: 0, y: 0, type: "CLUSTER" });
        return;
      }
      const cW = wrap.clientWidth,
        cH = wrap.clientHeight;
      mouse.x = (e.clientX / cW) * 2 - 1;
      mouse.y = -(e.clientY / cH) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);

      const nodeHits = raycaster.intersectObject(nodePoints);
      if (nodeHits.length > 0) {
        const idx = nodeHits[0].index!;
        const n = nodes[idx];
        const tw = 210,
          th = 110;
        let tx = e.clientX + 14,
          ty = e.clientY - 10;
        if (tx + tw > cW) tx = e.clientX - tw - 10;
        if (ty + th > cH) ty = e.clientY - th - 10;
        onTooltip({
          visible: true,
          x: tx,
          y: ty,
          type: isQuasar(n) ? "QUASAR" : "CLUSTER",
          mass: n.mass,
        });
        if (tooltipHideTimer) clearTimeout(tooltipHideTimer);
        return;
      }
      const voidHits = raycaster.intersectObjects(voidMeshes);
      if (voidHits.length > 0) {
        let tx = e.clientX + 14,
          ty = e.clientY - 10;
        if (tx + 210 > cW) tx = e.clientX - 220;
        onTooltip({ visible: true, x: tx, y: ty, type: "VOID" });
        if (tooltipHideTimer) clearTimeout(tooltipHideTimer);
        return;
      }
      tooltipHideTimer = setTimeout(
        () => onTooltip({ visible: false, x: 0, y: 0, type: "CLUSTER" }),
        80,
      );
    };
    const onMouseLeave = () =>
      onTooltip({ visible: false, x: 0, y: 0, type: "CLUSTER" });

    const onDown = () => {
      isDragging.current = true;
    };
    const onUp = () => {
      isDragging.current = false;
    };
    wrap.addEventListener("mousemove", onMouseMove);
    wrap.addEventListener("mouseleave", onMouseLeave);
    wrap.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    // ── Animate ───────────────────────────────────────────────────────
    const clock = new THREE.Clock();
    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      tick();
      const cp = getCamPos();
      camera.position.copy(cp);
      camera.lookAt(0, 0, 0);
      camera.updateMatrixWorld();

      filamentMat.uniforms.uTime.value = t;
      sheetMat.uniforms.uTime.value = t;
      nodeMat.uniforms.uTime.value = t;
      dmMat.uniforms.uTime.value = t;
      strmMat.uniforms.uTime.value = t;
      voidMats.forEach((m) => (m.uniforms.uT.value = t));
      haloMats.forEach((m) => (m.uniforms.uT.value = t));
      composer.render();
    };
    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      wrap.removeEventListener("mousemove", onMouseMove);
      wrap.removeEventListener("mouseleave", onMouseLeave);
      wrap.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      renderer.dispose();
      if (renderer.domElement.parentNode)
        renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return <div ref={wrapRef} className="absolute inset-0" />;
}
