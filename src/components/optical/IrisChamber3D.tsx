"use client";

import React, { useEffect, useRef, useState } from "react";
import { Eye } from "lucide-react";
import { useVisionComfort } from "@/components/accessibility/VisionComfortProvider";

export function IrisChamber3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { reducedMotion } = useVisionComfort();
  const [hovered, setHovered] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let time = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.min(w, h) * 0.36;

      if (!reducedMotion) {
        time += 0.012;
        pointerRef.current.x +=
          (pointerRef.current.targetX - pointerRef.current.x) * 0.06;
        pointerRef.current.y +=
          (pointerRef.current.targetY - pointerRef.current.y) * 0.06;
      } else {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }

      const gx = cx + pointerRef.current.x * 16;
      const gy = cy + pointerRef.current.y * 16;

      ctx.clearRect(0, 0, w, h);

      // Ambient caustic halo
      const halo = ctx.createRadialGradient(gx, gy, maxR * 0.2, cx, cy, maxR * 1.45);
      halo.addColorStop(0, "rgba(200, 138, 59, 0.24)");
      halo.addColorStop(0.45, "rgba(27, 42, 74, 0.32)");
      halo.addColorStop(1, "rgba(11, 14, 20, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Precision outer optical reticle rings
      ctx.strokeStyle = "rgba(247, 246, 242, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, maxR * 1.24, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(200, 138, 59, 0.28)";
      ctx.setLineDash([3, 7]);
      ctx.beginPath();
      ctx.arc(cx, cy, maxR * 1.12, time * 0.15, time * 0.15 + Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Iris outer limbal ring
      const irisGrad = ctx.createRadialGradient(gx, gy, maxR * 0.28, gx, gy, maxR);
      irisGrad.addColorStop(0, "#C88A3B");
      irisGrad.addColorStop(0.32, "#7C5225");
      irisGrad.addColorStop(0.68, "#1B2A4A");
      irisGrad.addColorStop(1, "#090D16");

      ctx.fillStyle = irisGrad;
      ctx.beginPath();
      ctx.arc(gx, gy, maxR, 0, Math.PI * 2);
      ctx.fill();

      // Procedural radial stromal iris fibers
      const fibers = 120;
      const breath = reducedMotion ? 0 : Math.sin(time * 1.2) * 0.03;
      const pupilRatio = (hovered ? 0.34 : 0.29) + breath;
      const pupilR = maxR * pupilRatio;

      for (let i = 0; i < fibers; i++) {
        const angle = (i / fibers) * Math.PI * 2 + (reducedMotion ? 0 : Math.sin(time * 0.3) * 0.02);
        const wave = Math.sin(i * 7.3) * 0.12;
        const inner = pupilR * (1.05 + wave * 0.2);
        const outer = maxR * (0.94 + wave * 0.05);

        ctx.strokeStyle =
          i % 3 === 0
            ? "rgba(235, 185, 110, 0.38)"
            : i % 2 === 0
            ? "rgba(110, 155, 220, 0.22)"
            : "rgba(200, 138, 59, 0.22)";
        ctx.lineWidth = i % 5 === 0 ? 1.4 : 0.8;
        ctx.beginPath();
        ctx.moveTo(gx + Math.cos(angle) * inner, gy + Math.sin(angle) * inner);
        ctx.lineTo(gx + Math.cos(angle) * outer, gy + Math.sin(angle) * outer);
        ctx.stroke();
      }

      // Collarette amber ring
      ctx.strokeStyle = "rgba(235, 185, 110, 0.55)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(gx, gy, pupilR * 1.38, 0, Math.PI * 2);
      ctx.stroke();

      // Deep Obsidian Pupil
      ctx.fillStyle = "#04060A";
      ctx.beginPath();
      ctx.arc(gx, gy, pupilR, 0, Math.PI * 2);
      ctx.fill();

      // Corneal specular light catchlight
      const specX = gx - maxR * 0.26;
      const specY = gy - maxR * 0.26;
      const specGrad = ctx.createRadialGradient(specX, specY, 1, specX, specY, maxR * 0.22);
      specGrad.addColorStop(0, "rgba(255, 255, 255, 0.85)");
      specGrad.addColorStop(0.35, "rgba(255, 245, 225, 0.25)");
      specGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = specGrad;
      ctx.beginPath();
      ctx.arc(specX, specY, maxR * 0.22, 0, Math.PI * 2);
      ctx.fill();

      if (!reducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, [reducedMotion, hovered]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current.targetX = Math.max(-1, Math.min(1, nx));
    pointerRef.current.targetY = Math.max(-1, Math.min(1, ny));
  };

  const handlePointerLeave = () => {
    setHovered(false);
    pointerRef.current.targetX = 0;
    pointerRef.current.targetY = 0;
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive sculptural human iris optical chamber"
      className="relative overflow-hidden rounded-3xl border border-hairline-strong bg-chamber p-6 text-ink-inverse shadow-2xl sm:p-8"
    >
      <div className="relative flex aspect-square flex-col items-center justify-between">
        <div className="z-10 flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-widest text-ink-inverse/70">
          <span>Optical Chamber 01</span>
          <span>OD / OS · 550nm</span>
        </div>

        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        />

        <div className="z-10 flex w-full items-center justify-between border-t border-ink-inverse/15 pt-4 text-xs text-ink-inverse/80">
          <span className="inline-flex items-center gap-1.5">
            <Eye className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
            {reducedMotion
              ? "Static Optical Plate (Reduced Motion)"
              : "Move cursor to track optical gaze"}
          </span>
          <span className="font-mono text-[11px] text-amber">
            {hovered ? "DILATION +15%" : "20/15 FOCUS"}
          </span>
        </div>
      </div>
    </div>
  );
}
