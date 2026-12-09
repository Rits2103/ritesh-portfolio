import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import FlagshipCaseStudy from "./FlagshipCaseStudy";
import SampleDemo from "./SampleDemo";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        id="projects"
        label="projects"
        title={profile.projectsSection.heading}
        intro={profile.projectsSection.intro}
      />
      <Reveal>
        <FlagshipCaseStudy />
      </Reveal>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <SampleDemo />
        </Reveal>
        {profile.projects.map((p, i) => (
          <Reveal key={p.name} delay={0.08 * (i + 1)}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
