/** Secondary project card. Links render only when their URLs exist. */
import type { Project } from "@/data/types";
import SmartLink from "@/components/ui/SmartLink";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/ui/Icons";
import { chip, monoLabel } from "@/components/ui/styles";

export default function ProjectCard({ project }: { project: Project }) {
  const slug = project.name.toLowerCase().replace(/\W+/g, "-");
  return (
    <article aria-labelledby={`${slug}-title`} className="flex flex-col rounded-3xl border border-line bg-surface p-6 md:p-8">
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
