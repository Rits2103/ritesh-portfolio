import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillMap from "./SkillMap";

export default function Skills() {
  const { skills } = profile;
  return (
    <Section id="skills" className="border-y border-line/60 bg-surface/40">
      <SectionHeading id="skills" label="skills" title={skills.heading} intro={skills.intro} />
      <SkillMap groups={skills.groups} usedIn={skills.usedIn} languages={skills.languages} other={skills.other} />
    </Section>
  );
}
