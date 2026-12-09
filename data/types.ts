/**
 * Types for /data/profile.ts.
 *
 * Every URL is `Url` (string | null). Components only render a link when the
 * value is a non-empty string, so setting a URL to `null` hides that button
 * everywhere instead of showing a dead link.
 */

export type Url = string | null;

export interface Links {
  github: Url;
  linkedin: Url;
  email: string;
  /** Path under /public, e.g. "/Ritesh_Shevare_Resume.pdf" */
  resume: Url;
}

export interface Hero {
  greeting: string;
  /** Rotating role line */
  roles: string[];
  /** One-line value proposition */
  valueProp: string;
  availability: string;
  photo: { src: string; alt: string };
}

export interface PathStep {
  id: string;
  label: string;
  where: string;
  period: string | null;
  note: string;
  icon: "gear" | "code" | "spark" | "bowl";
}

export interface SkillGroup {
  id: "genai" | "agentic" | "fullstack" | "backend" | "devops" | "tools";
  title: string;
  blurb: string;
  skills: string[];
}

export interface PipelineStep {
  title: string;
  detail: string;
}

export interface FlagshipProject {
  name: string;
  tagline: string;
  stack: string[];
  liveUrl: Url;
  repoUrl: Url;
  problem: string;
  approach: string[];
  pipeline: PipelineStep[];
  /** Short labels used inside the architecture diagram */
  diagram: { input: string; prompts: string; llm: string; json: string; scoring: string; ui: string; loop: string };
  scoringCriteria: string[];
  learned: string[];
}

export interface Project {
  name: string;
  tagline: string;
  stack: string[];
  points: string[];
  liveUrl: Url;
  repoUrl: Url;
}

export interface SampleDemo {
  title: string;
  description: string;
  caption: string;
  placeholder: string;
}

export interface Job {
  role: string;
  org: string;
  location: string | null;
  period: string;
  points: string[];
}

export interface Education {
  degree: string;
  school: string;
  location: string;
  period: string;
  score: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  title: string;
  location: string;
  summary: string;
  seo: { title: string; description: string };
  links: Links;
  hero: Hero;
  recruiter: {
    heading: string;
    pitch: string;
    topSkills: string[];
    flagship: string;
    lookingFor: string;
  };
  about: { heading: string; paragraphs: string[]; path: PathStep[] };
  skills: {
    heading: string;
    intro: string;
    groups: SkillGroup[];
    languages: string[];
    other: string[];
    /** Which skills each project is documented (in the resume) as using */
    usedIn: Record<string, string[]>;
  };
  projectsSection: { heading: string; intro: string };
  experienceSection: { heading: string };
  flagship: FlagshipProject;
  sampleDemo: SampleDemo;
  projects: Project[];
  experience: Job[];
  education: Education;
  languages: Language[];
  chat: { heading: string; intro: string; howItWorks: string; greeting: string; disclaimer: string; emailCta: string; starters: string[]; fallback: string };
  contact: {
    heading: string;
    intro: string;
    /** Formspree form ID (the part after /f/). null = the form opens the visitor's email app instead. */
    formspreeId: string | null;
  };
}
