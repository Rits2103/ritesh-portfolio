/**
 * SmartPrep AI case study: problem → approach → pipeline (with diagram) →
 * stack → what I learned. Live/repo buttons render only when their URLs exist.
 */
import { profile } from "@/data/profile";
import SmartLink from "@/components/ui/SmartLink";
import Reveal from "@/components/ui/Reveal";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/ui/Icons";
import { btn, chip, monoLabel } from "@/components/ui/styles";
import PipelineDiagram from "./PipelineDiagram";
import Spotlight from "@/components/ui/bits/Spotlight";

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-3 border-t border-line pt-8 md:grid-cols-[12rem_1fr] md:gap-10">
      <h4 className="flex items-baseline gap-3 font-display text-lg font-semibold">
        <span className="font-mono text-xs text-accent-ink">{n}</span>
        {title}
      </h4>
      <div className="text-muted">{children}</div>
    </Reveal>
  );
}

export default function FlagshipCaseStudy() {
  const p = profile.flagship;
  return (
    <article aria-labelledby="flagship-title" className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 md:p-10">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 size-80 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
      <Spotlight size={600} />

      <header className="relative">
        <p className={monoLabel}>flagship · case study</p>
        <h3 id="flagship-title" className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
          {p.name}
        </h3>
        <p className="mt-2 text-lg text-muted md:text-xl">{p.tagline}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
          {p.stack.map((s) => (
            <li key={s} className={chip}>
              {s}
            </li>
          ))}
        </ul>
        {(p.liveUrl || p.repoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            <SmartLink href={p.liveUrl} className={btn.primary}>
              Open the app <ArrowUpRightIcon size={16} />
            </SmartLink>
            <SmartLink href={p.repoUrl} className={btn.secondary}>
              <GitHubIcon size={16} /> Source code
            </SmartLink>
          </div>
        )}
      </header>

      <div className="relative mt-10 grid gap-8">
        <Block n="01" title="Problem">
          <p className="text-fg">{p.problem}</p>
        </Block>

        <Block n="02" title="Approach">
          <ul className="grid gap-3">
            {p.approach.map((a) => (
              <li key={a} className="flex gap-3">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block n="03" title="How the pipeline works">
          <ol className="grid gap-3 sm:grid-cols-2">
            {p.pipeline.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-line bg-bg/60 p-4">
                <p className="font-mono text-xs text-accent-ink">step {i + 1}</p>
                <p className="mt-1 font-medium text-fg">{step.title}</p>
                <p className="mt-1 text-sm">{step.detail}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6">
            <PipelineDiagram d={p.diagram} />
          </div>
          <div className="mt-6 rounded-xl border border-line bg-bg/60 p-4 font-mono text-xs leading-relaxed">
            <p className="text-muted">{"// each answer is scored on"}</p>
            <p className="mt-1 text-fg">
              {"{ "}
              {p.scoringCriteria.map((c, i) => (
                <span key={c}>
                  <span className="text-accent-ink">&quot;{c.toLowerCase()}&quot;</span>
                  {i < p.scoringCriteria.length - 1 ? ", " : ""}
                </span>
              ))}
              {" }"}
            </p>
          </div>
        </Block>

        <Block n="04" title="Stack">
          <p>{p.stack.join(" · ")}</p>
        </Block>

        <Block n="05" title="What I learned">
          <ul className="grid gap-3">
            {p.learned.map((l) => (
              <li key={l} className="flex gap-3">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </article>
  );
}
