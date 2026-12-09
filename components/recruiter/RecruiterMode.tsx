"use client";

/**
 * Recruiter Mode: a 30-second summary overlay (who, top skills, flagship
 * project, what he's looking for, and every contact route). Opened from the
 * navbar pill, the hero, or the command palette.
 */
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { onOpenOverlay } from "@/lib/events";
import Modal from "@/components/ui/Modal";
import SmartLink from "@/components/ui/SmartLink";
import { CloseIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/Icons";
import { btn, chip, iconBtn, monoLabel } from "@/components/ui/styles";

export default function RecruiterMode() {
  const [open, setOpen] = useState(false);
  useEffect(() => onOpenOverlay("recruiter", () => setOpen(true)), []);

  const { recruiter, links, name, location } = profile;

  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      labelledBy="recruiter-title"
      className="ml-auto h-dvh w-full sm:w-[28rem]"
    >
      <div className="flex h-full flex-col overflow-y-auto border-l border-line bg-surface p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className={monoLabel}>{"// recruiter mode"}</p>
            <h2 id="recruiter-title" className="mt-2 font-display text-2xl font-semibold tracking-tight">
              {recruiter.heading}
            </h2>
          </div>
          <button type="button" onClick={() => setOpen(false)} className={iconBtn} aria-label="Close Recruiter Mode">
            <CloseIcon size={18} />
          </button>
        </div>

        <p className="mt-6 text-lg leading-relaxed">
          <strong className="font-semibold">{name}</strong> · {location}
        </p>
        <p className="mt-2 text-muted">{recruiter.pitch}</p>

        <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-muted">Top skills</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {recruiter.topSkills.map((s) => (
            <li key={s} className={chip}>
              {s}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-muted">Flagship project</h3>
        <p className="mt-2">{recruiter.flagship}</p>

        <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-muted">Looking for</h3>
        <p className="mt-2">{recruiter.lookingFor}</p>

        <div className="mt-auto grid gap-3 pt-10">
          <a href={`mailto:${links.email}`} className={btn.primary}>
            <MailIcon size={16} /> {links.email}
          </a>
          <div className="grid grid-cols-3 gap-3">
            <SmartLink href={links.resume} download className={btn.secondary}>
              <DownloadIcon size={16} /> Resume
            </SmartLink>
            <SmartLink href={links.github} className={btn.secondary}>
              <GitHubIcon size={16} /> GitHub
            </SmartLink>
            <SmartLink href={links.linkedin} className={btn.secondary}>
              <LinkedInIcon size={16} /> LinkedIn
            </SmartLink>
          </div>
        </div>
      </div>
    </Modal>
  );
}
