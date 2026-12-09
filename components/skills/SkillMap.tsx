"use client";

/**
 * Interactive skill map. Four clusters are always visible; the project filter
 * lights up the skills that project used (per the resume) and dims the rest.
 * Highlighting uses weight + an accent dot, not colour alone.
 */
import { useState } from "react";
import type { SkillGroup } from "@/data/types";

type Props = {
  groups: SkillGroup[];
  usedIn: Record<string, string[]>;
  languages: string[];
  other: string[];
};

const ALL = "All skills";

export default function SkillMap({ groups, usedIn, languages, other }: Props) {
  const filters = [ALL, ...Object.keys(usedIn)];
  const [filter, setFilter] = useState(ALL);
  const active = filter === ALL ? null : new Set(usedIn[filter]);

  return (
    <div>
      <div role="group" aria-label="Highlight skills by project" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${
              filter === f ? "border-accent bg-accent text-on-accent" : "border-line bg-surface text-muted hover:text-fg"
            }`}
          >
            {f === ALL ? f : `Used in ${f}`}
          </button>
        ))}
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
              className={`relative overflow-hidden rounded-2xl border bg-surface p-6 transition-colors duration-300 ${
                active && hits > 0 ? "border-accent/60" : "border-line"
              }`}
            >
              <span aria-hidden className="absolute right-5 top-5 font-mono text-xs text-muted">
                0{gi + 1}
              </span>
              <h3 className="font-display text-xl font-semibold">{g.title}</h3>
              <p className="mt-1 text-sm text-muted">{g.blurb}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.skills.map((s) => {
                  const on = !active || active.has(s);
                  return (
                    <li
                      key={s}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-all duration-300 ${
                        active && on
                          ? "border-accent/70 bg-surface-2 font-semibold text-fg"
                          : on
                            ? "border-line bg-surface-2 text-fg"
                            : "border-line/50 text-muted/60"
                      }`}
                    >
                      {active && on && <span aria-hidden className="size-1.5 rounded-full bg-accent" />}
                      {s}
                    </li>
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
