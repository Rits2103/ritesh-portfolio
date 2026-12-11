"use client";

/**
 * Adapted from React Bits "ClickSpark": a small burst of accent-colored lines
 * wherever the visitor clicks. One fixed canvas, no pointer capture; skipped
 * entirely for reduced-motion visitors.
 */
import { useEffect, useRef } from "react";

type Spark = { x: number; y: number; angle: number; start: number };

const COUNT = 8;
const RADIUS = 18;
const LENGTH = 9;
const DURATION = 420;

export default function ClickSpark() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let sparks: Spark[] = [];
    let frame = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--accent-ink").trim() || "#c6f432";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      sparks = sparks.filter((s) => {
        const t = (now - s.start) / DURATION;
        if (t >= 1) return false;
        const eased = t * (2 - t);
        const dist = eased * RADIUS;
        const len = LENGTH * (1 - eased);
        ctx.beginPath();
        ctx.moveTo(s.x + dist * Math.cos(s.angle), s.y + dist * Math.sin(s.angle));
        ctx.lineTo(s.x + (dist + len) * Math.cos(s.angle), s.y + (dist + len) * Math.sin(s.angle));
        ctx.stroke();
        return true;
      });
      frame = sparks.length ? requestAnimationFrame(draw) : 0;
    };

    const click = (e: MouseEvent) => {
      const now = performance.now();
      for (let i = 0; i < COUNT; i++) {
        sparks.push({ x: e.clientX, y: e.clientY, angle: (2 * Math.PI * i) / COUNT, start: now });
      }
      if (!frame) frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("click", click);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("click", click);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[100] size-full" />;
}
