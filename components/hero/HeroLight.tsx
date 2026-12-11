"use client";

/**
 * Hero lighting, two layers that follow the cursor:
 * - Always on: a lime grid that shows only around the cursor.
 * - "Lights off" (opt-in toggle): the hero goes dark except for a flashlight
 *   circle around the cursor. Esc or the button turns the lights back on.
 * Pointer-only (hidden on touch); the overlay never blocks clicks.
 */
import { useEffect, useRef, useState } from "react";
import { FlashlightIcon } from "@/components/ui/Icons";
import { unlock } from "@/lib/gameMode";

export default function HeroLight() {
  const ref = useRef<HTMLDivElement>(null);
  const [dark, setDark] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      host.style.setProperty("--lx", `${e.clientX - r.left}px`);
      host.style.setProperty("--ly", `${e.clientY - r.top}px`);
      setHover(true);
    };
    const leave = () => setHover(false);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  useEffect(() => {
    if (!dark) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setDark(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [dark]);

  return (
    <div ref={ref} className="contents">
      {/* Grid revealed around the cursor (sits under the content) */}
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={
          {
            "--grid": "color-mix(in oklab, var(--accent-ink) 30%, transparent)",
            opacity: hover && !dark ? 1 : 0,
            maskImage: "radial-gradient(220px circle at var(--lx, 50%) var(--ly, 40%), black, transparent 75%)",
            WebkitMaskImage: "radial-gradient(220px circle at var(--lx, 50%) var(--ly, 40%), black, transparent 75%)",
          } as React.CSSProperties
        }
      />

      {/* Flashlight overlay (above the content, never intercepts clicks) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-500"
        style={{
          opacity: dark ? 1 : 0,
          background:
            "radial-gradient(200px circle at var(--lx, 50%) var(--ly, 40%), transparent 0%, rgb(0 0 0 / 0.35) 55%, rgb(4 5 6 / 0.96) 100%)",
        }}
      />

      <button
        type="button"
        aria-pressed={dark}
        onClick={() => {
          if (!dark) unlock("lights");
          setDark((d) => !d);
        }}
        className={`absolute bottom-5 right-5 z-30 hidden min-h-9 items-center gap-2 rounded-full border px-3.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors pointer-fine:inline-flex ${
          dark ? "border-accent bg-accent text-on-accent" : "border-line bg-surface/80 text-muted backdrop-blur hover:text-fg"
        }`}
      >
        <FlashlightIcon size={14} />
        {dark ? "Lights on · Esc" : "Lights off"}
      </button>
    </div>
  );
}
