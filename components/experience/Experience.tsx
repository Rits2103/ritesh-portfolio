/** Experience timeline, newest first. */
import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function Experience() {
  return (
    <Section id="experience" className="border-y border-line/60 bg-surface/40">
      <SectionHeading id="experience" label="experience" title={profile.experienceSection.heading} />
      <ol className="relative grid gap-10 border-l border-line pl-8 md:ml-[11rem] md:pl-10">
        {profile.experience.map((job, i) => (
          <Reveal as="li" key={`${job.org}-${job.role}`} delay={i * 0.06} className="relative">
            <span
              aria-hidden
              className={`absolute -left-[2.4rem] top-1.5 size-3 rounded-full border-2 md:-left-[2.9rem] ${
                /present/i.test(job.period) ? "border-accent bg-accent" : "border-muted bg-bg"
              }`}
            />
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted md:absolute md:-left-[13.5rem] md:top-1 md:w-40 md:text-right">
              {job.period}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold md:mt-0">
              {job.role} <span className="text-muted">·</span> <span className="text-accent-ink">{job.org}</span>
            </h3>
            {job.location && <p className="text-sm text-muted">{job.location}</p>}
            <ul className="mt-3 grid max-w-3xl gap-2 text-muted">
              {job.points.map((pt) => (
                <li key={pt} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-muted" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
