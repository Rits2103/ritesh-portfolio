/** Education + languages: compact, two cards. */
import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { monoLabel } from "@/components/ui/styles";

export default function Education() {
  const { education: e, languages } = profile;
  return (
    <Section id="education" className="py-12 md:py-16">
      <h2 id="education-title" className="sr-only">
        Education and languages
      </h2>
      <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
        <Reveal className="rounded-2xl border border-line bg-surface p-6">
          <p className={monoLabel}>{"// education"}</p>
          <h3 className="mt-2 font-display text-xl font-semibold">{e.degree}</h3>
          <p className="text-muted">
            {e.school}, {e.location}
          </p>
          <p className="mt-3 font-mono text-sm text-muted">
            {e.period} · Score {e.score}
          </p>
        </Reveal>
        <Reveal delay={0.06} className="rounded-2xl border border-line bg-surface p-6">
          <p className={monoLabel}>{"// languages"}</p>
          <ul className="mt-3 grid gap-2">
            {languages.map((l) => (
              <li key={l.name} className="flex items-baseline justify-between gap-4">
                <span className="font-medium">{l.name}</span>
                <span className="text-sm text-muted">{l.level}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
