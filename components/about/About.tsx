import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import PathTimeline from "./PathTimeline";

export default function About() {
  const { about } = profile;
  return (
    <Section id="about">
      <SectionHeading id="about" label="about" title={about.heading} />
      <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p className={i === 0 ? "text-fg" : undefined}>{p}</p>
            </Reveal>
          ))}
        </div>
        <PathTimeline steps={about.path} />
      </div>
    </Section>
  );
}
