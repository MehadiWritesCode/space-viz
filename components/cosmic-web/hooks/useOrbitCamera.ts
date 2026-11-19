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

import { useRef, useCallback, useEffect } from "react";
import * as THREE from "three";

interface UseOrbitCameraOptions {
  initialDist?: number;
  autoRotate?: boolean;
  onZoomChange?: (zoom: number) => void;
}

export function useOrbitCamera(
  wrapRef: React.RefObject<HTMLDivElement | null>,
  {
    initialDist = 30,
    autoRotate = true,
    onZoomChange,
  }: UseOrbitCameraOptions = {},
) {
  const orbitQ = useRef(new THREE.Quaternion());
  const camDist = useRef(initialDist);
  const tgtDist = useRef(initialDist);
  const isDrag = useRef(false);
  const doAutoRot = useRef(autoRotate);
  const lX = useRef(0),
    lY = useRef(0);
  const lTD = useRef(0),
    lTX = useRef(0),
    lTY = useRef(0);
  const upAxis = new THREE.Vector3(0, 1, 0);

  orbitQ.current.setFromEuler(new THREE.Euler(-0.38, 0.2, 0));

  const applyDrag = useCallback((dx: number, dy: number) => {
    orbitQ.current.premultiply(
      new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 1, 0),
        -dx * 0.004,
      ),
    );
    orbitQ.current.multiply(
      new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(1, 0, 0),
        -dy * 0.004,
      ),
    );
  }, []);

  const getCamPos = useCallback(() => {
    return new THREE.Vector3(0, 0, camDist.current).applyQuaternion(
      orbitQ.current,
    );
  }, []);

  const updateZoomLabel = useCallback(
    (dist: number) => {
      onZoomChange?.(parseFloat((initialDist / dist).toFixed(1)));
    },
    [initialDist, onZoomChange],
  );

  const zoomIn = useCallback(() => {
    tgtDist.current = Math.max(4, tgtDist.current * 0.6);
    updateZoomLabel(tgtDist.current);
  }, [updateZoomLabel]);

  const zoomOut = useCallback(() => {
    tgtDist.current = Math.min(300, tgtDist.current * 1.6);
    updateZoomLabel(tgtDist.current);
  }, [updateZoomLabel]);

  // Tick — call this each frame from animate loop
  const tick = useCallback(() => {
    if (doAutoRot.current) {
      orbitQ.current.premultiply(
        new THREE.Quaternion().setFromAxisAngle(upAxis, 0.0006),
      );
    }
    camDist.current += (tgtDist.current - camDist.current) * 0.07;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const onMouseDown = (e: MouseEvent) => {
      isDrag.current = true;
      doAutoRot.current = false;
      lX.current = e.clientX;
      lY.current = e.clientY;
    };
    const onMouseUp = () => {
      isDrag.current = false;
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDrag.current) return;
      applyDrag(e.clientX - lX.current, e.clientY - lY.current);
      lX.current = e.clientX;
      lY.current = e.clientY;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      tgtDist.current *= e.deltaY > 0 ? 1.08 : 0.93;
      tgtDist.current = Math.max(4, Math.min(300, tgtDist.current));
      updateZoomLabel(tgtDist.current);
    };
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDrag.current = true;
        doAutoRot.current = false;
        lTX.current = e.touches[0].clientX;
        lTY.current = e.touches[0].clientY;
      }
      if (e.touches.length === 2) {
        lTD.current = Math.hypot(
          e.touches[1].clientX - e.touches[0].clientX,
          e.touches[1].clientY - e.touches[0].clientY,
        );
      }
    };
    const onTouchEnd = () => {
      isDrag.current = false;
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches.length === 1 && isDrag.current) {
        applyDrag(
          e.touches[0].clientX - lTX.current,
          e.touches[0].clientY - lTY.current,
        );
        lTX.current = e.touches[0].clientX;
        lTY.current = e.touches[0].clientY;
      }
      if (e.touches.length === 2) {
        const d = Math.hypot(
          e.touches[1].clientX - e.touches[0].clientX,
          e.touches[1].clientY - e.touches[0].clientY,
        );
        tgtDist.current = Math.max(
          4,
          Math.min(300, (tgtDist.current * lTD.current) / d),
        );
        lTD.current = d;
      }
    };

    wrap.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mousemove", onMouseMove);
    wrap.addEventListener("wheel", onWheel, { passive: false });
    wrap.addEventListener("touchstart", onTouchStart, { passive: true });
    wrap.addEventListener("touchend", onTouchEnd, { passive: true });
    wrap.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      wrap.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mousemove", onMouseMove);
      wrap.removeEventListener("wheel", onWheel);
      wrap.removeEventListener("touchstart", onTouchStart);
      wrap.removeEventListener("touchend", onTouchEnd);
      wrap.removeEventListener("touchmove", onTouchMove);
    };
  }, [wrapRef, applyDrag, updateZoomLabel]);

  return { getCamPos, tick, isDragging: isDrag, zoomIn, zoomOut };
}
