"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./ascii-waves.module.css";

const glyphs = "·.:+*#";
const frameInterval = 1000 / 24;

function drawWaves(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  phase: number,
) {
  const step = width < 640 ? 7 : 10;
  const rows = Math.min(52, Math.ceil(height / 10));
  context.clearRect(0, 0, width, height);
  context.font = `${step}px "Courier New", monospace`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  const ink = context.createLinearGradient(0, 0, width, 0);
  ink.addColorStop(0, "#368aff");
  ink.addColorStop(0.5, "#ad84fb");
  ink.addColorStop(1, "#ff6438");
  context.fillStyle = ink;

  // Project successive rows towards the viewer, leaving the centre low
  // so the two crests frame the portfolio links.
  for (let row = 0; row < rows; row++) {
    const depth = row / rows;
    const spacing = step * (0.83 + depth * 0.7);
    const drift = phase - depth * 3.7;
    const horizon = 0.34 + depth * depth * 0.72;
    context.beginPath();

    for (let col = 0; col <= Math.ceil(width / spacing); col++) {
      const x = col * spacing;
      const u = x / width;
      const ridge = Math.cos((u - 0.5) * 8.7 + Math.sin(drift) * 0.85);
      const fold = Math.sin(u * 11 + drift) * 0.09;
      const y = height * (horizon + ridge * 0.19 + fold);
      context.lineTo(x, y);
      if (y < 0 || y > height) continue;

      // Small moving highlights pick out the shape of the surface.
      const highlight = Math.pow((1 + Math.cos(u * 12 - phase * 1.5 + depth * 5)) / 2, 5);
      const intensity = 0.16 + 0.46 * highlight + 0.28 * (1 - depth);
      context.globalAlpha = intensity;
      const glyph = glyphs[Math.floor(intensity * glyphs.length)];
      context.fillText(glyph, x, y);
    }

    if (row % 3 === 0) {
      context.globalAlpha = 0.19 * (1 - depth);
      context.strokeStyle = ink;
      context.lineWidth = 0.8;
      context.stroke();
    }
  }

  context.globalAlpha = 1;
}

export function AsciiWaves() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastFrame = 0;

    const resize = () => {
      ({ width, height } = canvas.getBoundingClientRect());
      const scale = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      drawWaves(context, width, height, phaseRef.current);
    };

    const animate = (now: number) => {
      if (!lastFrame) lastFrame = now;
      if (now - lastFrame >= frameInterval) {
        phaseRef.current += Math.min(now - lastFrame, 100) / 1500;
        lastFrame = now;
        drawWaves(context, width, height, phaseRef.current);
      }
      frame = requestAnimationFrame(animate);
    };

    const updateMotion = () => {
      cancelAnimationFrame(frame);
      lastFrame = 0;
      if (!paused && !motion.matches && !document.hidden) {
        frame = requestAnimationFrame(animate);
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    updateMotion();
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateMotion);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateMotion);
    };
  }, [paused]);

  return (
    <>
      <canvas className={styles.canvas} ref={canvasRef} aria-hidden="true" />
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play background animation" : "Pause background animation"}
        className="absolute right-5 bottom-5 z-20 grid size-9 place-items-center rounded-md border border-[var(--entry-line)] bg-[var(--entry-surface)] text-[var(--entry-muted)] hover:text-[var(--entry-text)] motion-reduce:hidden sm:right-8 sm:bottom-7"
      >
        {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
      </button>
    </>
  );
}
