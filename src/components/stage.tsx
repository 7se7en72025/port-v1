"use client";

import { useEffect, useRef } from "react";

/**
 * Gives its children a 3D camera. Sets --s (-1 entering, 0 centred, 1 leaving)
 * and --mx / --my (pointer, -1 to 1), eased, for CSS transforms to use.
 */
export function Stage({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const now = { s: 0, x: 0, y: 0 };
    const want = { s: 0, x: 0, y: 0 };
    let frame = 0, last = 0, visible = false, placed = false;

    const measure = () => {
      const box = el.getBoundingClientRect();
      want.s = Math.max(-1, Math.min(1, (innerHeight / 2 - (box.top + box.height / 2)) / ((innerHeight + box.height) / 2)));
    };
    const tick = (time: number) => {
      frame = 0;
      const step = Math.min((time - last) / 1000, 0.05);
      last = time;
      let moving = false;
      for (const key of ["s", "x", "y"] as const) {
        const gap = want[key] - now[key];
        if (Math.abs(gap) > 0.0005) moving = true;
        now[key] += gap * (1 - Math.exp(-step * 7));
      }
      el.style.setProperty("--s", now.s.toFixed(4));
      el.style.setProperty("--mx", now.x.toFixed(4));
      el.style.setProperty("--my", now.y.toFixed(4));
      if (moving && visible) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (frame || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const scroll = () => { if (visible) { measure(); wake(); } };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const box = el.getBoundingClientRect();
      want.x = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width) * 2 - 1));
      want.y = Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height) * 2 - 1));
      wake();
    };
    const leave = () => { want.x = want.y = 0; wake(); };
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) return;
      measure();
      if (!placed) { now.s = want.s; placed = true; }
      wake();
    }, { rootMargin: "15%" });
    watch.observe(el);
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("resize", scroll);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      removeEventListener("scroll", scroll);
      removeEventListener("resize", scroll);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <div ref={ref} className={`stage ${className ?? ""}`}>{children}</div>;
}
