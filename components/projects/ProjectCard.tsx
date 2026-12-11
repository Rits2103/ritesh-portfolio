/** Secondary project card. Links render only when their URLs exist. */
import type { Project } from "@/data/types";
import SmartLink from "@/components/ui/SmartLink";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/ui/Icons";
import { chip, monoLabel } from "@/components/ui/styles";
import Spotlight from "@/components/ui/bits/Spotlight";

export default function ProjectCard({ project }: { project: Project }) {
  const slug = project.name.toLowerCase().replace(/\W+/g, "-");
  return (
    <article aria-labelledby={`${slug}-title`} className="relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent-ink/40 md:p-8">
      <Spotlight />
      <p className={monoLabel}>{"// project"}</p>
      <h3 id={`${slug}-title`} className="mt-2 font-display text-2xl font-semibold">
        {project.name}
      </h3>
      <p className="mt-1 text-muted">{project.tagline}</p>
      <ul className="mt-5 grid gap-3 text-sm">
        {project.points.map((pt) => (
          <li key={pt} className="flex gap-3">
            <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
      <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Tech stack">
        {project.stack.map((s) => (
          <li key={s} className={chip}>
            {s}
          </li>
        ))}
      </ul>
      {(project.liveUrl || project.repoUrl) && (
        <div className="mt-5 flex gap-4 text-sm">
          <SmartLink href={project.liveUrl} className="inline-flex items-center gap-1 text-accent-ink hover:underline">
            Live <ArrowUpRightIcon size={14} />
          </SmartLink>
          <SmartLink href={project.repoUrl} className="inline-flex items-center gap-1 text-accent-ink hover:underline">
            <GitHubIcon size={14} /> Code
          </SmartLink>
        </div>
      )}
    </article>
  );
}
