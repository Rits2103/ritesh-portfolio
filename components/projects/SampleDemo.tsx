"use client";

/**
 * "Try a sample": type a job role, get 3 sample interview questions from
 * /api/sample (LLM with structured JSON output, or a built-in sample set if the
 * API is unavailable). Wording stays neutral: it's a demo, not the product.
 */
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/profile";
import { SparkIcon } from "@/components/ui/Icons";
import { btn, monoLabel } from "@/components/ui/styles";

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "done"; role: string; questions: string[] }
  | { kind: "error"; message: string };

export default function SampleDemo() {
  const demo = profile.sampleDemo;
  const [role, setRole] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const value = role.trim();
    if (!value) return;
    setState({ kind: "loading" });
    try {
      const res = await fetch("/api/sample", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: value }),
      });
      const data = (await res.json()) as { questions?: string[]; error?: string };
      if (!res.ok || !data.questions?.length) throw new Error(data.error ?? "Something went wrong.");
      setState({ kind: "done", role: value, questions: data.questions });
    } catch (err) {
      setState({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <article aria-labelledby="sample-title" className="flex flex-col rounded-3xl border border-line bg-surface p-6 md:p-8">
      <p className={monoLabel}>{"// demo"}</p>
      <h3 id="sample-title" className="mt-2 font-display text-2xl font-semibold">
        {demo.title}
      </h3>
      <p className="mt-2 text-muted">{demo.description}</p>

      <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="sample-role" className="sr-only">
          Job role
        </label>
        <div className="flex min-h-12 flex-1 items-center rounded-full border border-line bg-bg px-4 font-mono text-sm focus-within:border-accent-ink">
          <span aria-hidden className="mr-2 text-accent-ink">
            &gt;
          </span>
          <input
            id="sample-role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            maxLength={60}
            placeholder={demo.placeholder}
            autoComplete="off"
            className="w-full bg-transparent py-3 outline-none placeholder:text-muted focus-visible:outline-none"
          />
        </div>
        <button type="submit" className={btn.primary} disabled={state.kind === "loading" || !role.trim()}>
          <SparkIcon size={16} />
          {state.kind === "loading" ? "Generating…" : "Generate"}
        </button>
      </form>

      <div aria-live="polite" className="mt-6 min-h-24">
        {state.kind === "error" && <p className="text-sm text-muted">{state.message}</p>}
        {state.kind === "loading" && (
          <ul className="grid gap-3" aria-hidden>
            {[0, 1, 2].map((i) => (
              <li key={i} className="h-14 animate-pulse rounded-xl bg-surface-2" />
            ))}
          </ul>
        )}
        {state.kind === "done" && (
          <>
            <p className="sr-only">Three sample questions for {state.role}:</p>
            <ol className="grid gap-3">
              <AnimatePresence>
                {state.questions.map((q, i) => (
                  <motion.li
                    key={`${state.role}-${i}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.12, duration: 0.4 }}
                    className="flex gap-3 rounded-xl border border-line bg-bg/60 p-4 text-sm"
                  >
                    <span className="font-mono text-accent-ink">Q{i + 1}</span>
                    <span>{q}</span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ol>
          </>
        )}
      </div>

      <p className="mt-auto pt-6 text-xs text-muted">{demo.caption}</p>
    </article>
  );
}
