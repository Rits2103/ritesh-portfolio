"use client";

/**
 * Game Mode overlay: a pixel HUD (player, current level, XP bar = scroll
 * progress, trophies), achievement toasts, and the Konami code listener.
 * All of it is decorative and never intercepts clicks; the page underneath
 * works exactly the same.
 */
import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { profile } from "@/data/profile";
import { sections } from "@/lib/site";
import {
  ACHIEVEMENTS,
  gameStartedAt,
  getUnlocked,
  isGameOn,
  onAchievement,
  setGameMode,
  subscribe,
  unlock,
  type Achievement,
} from "@/lib/gameMode";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
const LEVELS = [{ id: "top", label: "Start" }, ...sections];
const NONE: string[] = [];

export default function GameMode() {
  const on = useSyncExternalStore(subscribe, isGameOn, () => false);
  const unlocked = useSyncExternalStore(subscribe, getUnlocked, () => NONE);
  const [level, setLevel] = useState(0);
  const [toasts, setToasts] = useState<(Achievement & { key: number })[]>([]);
  const { scrollYProgress } = useScroll();
  const xp = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  // Konami code: always listening, turns Game Mode on.
  useEffect(() => {
    let i = 0;
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.("input, textarea, [contenteditable]")) return;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      i = k === KONAMI[i] ? i + 1 : k === KONAMI[0] ? 1 : 0;
      if (i === KONAMI.length) {
        i = 0;
        if (!isGameOn()) setGameMode(true);
        unlock("konami");
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  // Track the current "level" (section) and unlock visits.
  useEffect(() => {
    if (!on) return;
    const els = LEVELS.map((l) => document.getElementById(l.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          setLevel(LEVELS.findIndex((l) => l.id === e.target.id));
          if (e.target.id === "top") continue;
          unlock(`visit-${e.target.id}`);
          if (e.target.id === "contact" && Date.now() - gameStartedAt() < 20000) unlock("speedrun");
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [on]);

  // Achievement toasts.
  useEffect(
    () =>
      onAchievement((a) => {
        const key = Date.now() + Math.random();
        setToasts((t) => [...t, { ...a, key }]);
        setTimeout(() => setToasts((t) => t.filter((x) => x.key !== key)), 3200);
      }),
    [],
  );

  return (
    <>
      <div aria-live="polite" className="pointer-events-none fixed right-4 top-20 z-[95] grid w-[min(20rem,calc(100vw-2rem))] gap-3">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.key}
              initial={{ opacity: 0, x: 40, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ type: "spring", stiffness: 380, damping: 26 }}
              className="pixel-box flex items-center gap-3 bg-surface p-3"
            >
              <span aria-hidden className="grid size-10 shrink-0 place-items-center bg-accent text-lg">
                🏆
              </span>
              <div className="min-w-0">
                <p className="font-pixel text-[0.5rem] uppercase leading-relaxed text-accent-ink">Achievement unlocked</p>
                <p className="font-pixel text-[0.65rem] leading-relaxed text-fg">{t.title}</p>
                <p className="text-xs text-muted">{t.detail}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {on && (
          <motion.aside
            aria-label="Game HUD"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="pixel-box pointer-events-none fixed bottom-4 left-4 z-[95] hidden w-64 bg-surface/95 p-3 font-pixel text-[0.55rem] uppercase leading-relaxed backdrop-blur sm:block"
          >
            <div className="flex items-center justify-between">
              <span className="text-accent-ink">P1 · {profile.shortName}</span>
              <span className="hp text-red-400" aria-label="3 lives">
                ♥♥♥
              </span>
            </div>
            <p className="mt-2 text-fg">
              LVL {level} · {LEVELS[level]?.label}
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-muted">XP</span>
              <div className="h-2.5 flex-1 border border-line bg-bg p-px">
                <motion.div className="h-full origin-left bg-accent" style={{ scaleX: xp }} />
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between text-muted">
              <span>
                🏆 {unlocked.length}/{ACHIEVEMENTS.length}
              </span>
              <span className="blink text-accent-ink">↑↑↓↓←→←→BA</span>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
