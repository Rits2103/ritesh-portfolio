"use client";

/**
 * Adapted from React Bits "SpotlightCard": a soft accent glow that follows the
 * cursor. Drop it inside any `relative overflow-hidden` card; it listens to its
 * parent, so the card itself can stay a Server Component.
 */
import { useEffect, useRef } from "react";

export default function Spotlight({ size = 420 }: { size?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host || window.matchMedia("(pointer: coarse)").matches) return;

    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
      el.style.opacity = "1";
    };
    const leave = () => (el.style.opacity = "0");
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500"
      style={{ background: `radial-gradient(${size}px circle at var(--x) var(--y), var(--glow), transparent 70%)` }}
    />
  );
}
