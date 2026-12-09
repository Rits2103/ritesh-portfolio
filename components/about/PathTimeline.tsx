"use client";

/**
 * "The path" timeline: manufacturing → developer → AI engineer → founder.
 * The connecting line draws itself as you scroll (static under reduced motion).
 */
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { useRef } from "react";
import type { PathStep } from "@/data/types";
import { BowlIcon, CodeIcon, GearIcon, SparkIcon } from "@/components/ui/Icons";

const icons = { gear: GearIcon, code: CodeIcon, spark: SparkIcon, bowl: BowlIcon };

export default function PathTimeline({ steps }: { steps: PathStep[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });

  return (
    <ol ref={ref} className="relative grid gap-8 pl-14" aria-label="Career path">
      {/* Track + animated progress line */}
      <span aria-hidden className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-line" />
      <motion.span
        aria-hidden
        style={{ scaleY: reduce ? 1 : scrollYProgress }}
        className="absolute bottom-6 left-[1.35rem] top-6 w-px origin-top bg-accent"
      />
      {steps.map((step, idx) => {
        const Icon = icons[step.icon];
        const last = idx === steps.length - 1;
        return (
          <li key={step.id} className="relative">
            <span
              aria-hidden
              className={`absolute -left-14 top-0 grid size-11 place-items-center rounded-xl border ${
                last ? "border-accent bg-accent text-on-accent" : "border-line bg-surface text-accent-ink"
              }`}
            >
              <Icon size={20} />
            </span>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              {step.period ?? "now"}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold">{step.label}</h3>
            <p className="text-sm text-muted">{step.where}</p>
            <p className="mt-2 text-sm leading-relaxed">{step.note}</p>
          </li>
        );
      })}
    </ol>
  );
}
