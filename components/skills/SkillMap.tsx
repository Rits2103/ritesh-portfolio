"use client";

/**
 * Interactive skill map. The project filter lights up the skills that project
 * used (per the resume), and each cluster shows how much of it that project covered.
 * Highlighting uses weight + an accent dot, not colour alone.
 */
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { SkillGroup } from "@/data/types";
import Spotlight from "@/components/ui/bits/Spotlight";

type Props = {
  groups: SkillGroup[];
  usedIn: Record<string, string[]>;
  languages: string[];
  other: string[];
};

const ALL = "All skills";
const ease = [0.22, 1, 0.36, 1] as const;

export default function SkillMap({ groups, usedIn, languages, other }: Props) {
  const filters = [ALL, ...Object.keys(usedIn)];
  const [filter, setFilter] = useState(ALL);
  const active = filter === ALL ? null : new Set(usedIn[filter]);

  return (
    <div>
      <div role="group" aria-label="Highlight skills by project" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const on = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f)}
              className={`relative min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${
                on ? "border-accent text-on-accent" : "border-line bg-surface text-muted hover:text-fg"
              }`}
            >
              {on && (
                <motion.span
                  layoutId="skill-filter-pill"
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{f === ALL ? f : `Used in ${f}`}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {active ? `Highlighting ${active.size} skills used in ${filter}.` : "Showing all skills."}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {groups.map((g, gi) => {
          const hits = active ? g.skills.filter((s) => active.has(s)).length : g.skills.length;
          return (
            <article
              key={g.id}
              className={`relative overflow-hidden rounded-2xl border bg-surface p-6 transition-[border-color,opacity] duration-300 ${
                active && hits > 0 ? "border-accent/60" : "border-line"
              } ${active && hits === 0 ? "opacity-60" : ""}`}
            >
              <Spotlight size={320} />
              <span aria-hidden className="absolute right-5 top-5 font-mono text-xs text-muted">
                0{gi + 1}
              </span>
              <h3 className="font-display text-xl font-semibold">{g.title}</h3>
              <p className="mt-1 text-sm text-muted">{g.blurb}</p>

              <AnimatePresence initial={false}>
                {active && (
                  <motion.div
                    key="meter"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 flex items-center gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                        <motion.div
                          className="h-full rounded-full bg-accent"
                          initial={{ width: 0 }}
                          animate={{ width: `${(hits / g.skills.length) * 100}%` }}
                          transition={{ duration: 0.6, ease }}
                        />
                      </div>
                      <span className="font-mono text-xs text-muted">
                        {hits} / {g.skills.length} used
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <ul className="relative mt-5 flex flex-wrap gap-2">
                {g.skills.map((s, si) => {
                  const on = !active || active.has(s);
                  return (
                    <motion.li
                      key={s}
                      animate={active && on ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                      transition={{ duration: 0.4, delay: si * 0.03, ease }}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors duration-300 ${
                        active && on
                          ? "border-accent/70 bg-surface-2 font-semibold text-fg"
                          : on
                            ? "border-line bg-surface-2 text-fg"
                            : "border-line/50 text-muted/60"
                      }`}
                    >
                      {active && on && <span aria-hidden className="size-1.5 rounded-full bg-accent" />}
                      {s}
                    </motion.li>
                  );
                })}
              </ul>
            </article>
          );
        })}
      </div>

      <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-2xl border border-line px-5 py-4">
          <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Languages</dt>
          <dd>{languages.join(" · ")}</dd>
        </div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-2xl border border-line px-5 py-4">
          <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Also</dt>
          <dd>{other.join(" · ")}</dd>
        </div>
      </dl>
    </div>
  );
}
