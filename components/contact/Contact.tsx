import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartLink from "@/components/ui/SmartLink";
import Reveal from "@/components/ui/Reveal";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/Icons";
import { btn } from "@/components/ui/styles";
import CopyEmail from "./CopyEmail";
import ContactForm from "./ContactForm";

export default function Contact() {
  const { contact, links } = profile;
  return (
    <Section id="contact">
      <SectionHeading id="contact" label="contact" title={contact.heading} intro={contact.intro} />
      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
        <Reveal className="grid content-start gap-4">
          <div className="flex flex-wrap items-center gap-1">
            <a
              href={`mailto:${links.email}`}
              className="inline-flex items-center gap-2 break-all font-display text-xl font-semibold text-accent-ink hover:underline sm:text-2xl"
            >
              <MailIcon size={20} className="shrink-0" />
              {links.email}
            </a>
            <CopyEmail email={links.email} />
          </div>
          <div className="flex flex-wrap gap-3">
            <SmartLink href={links.linkedin} className={btn.secondary}>
              <LinkedInIcon size={16} /> LinkedIn
            </SmartLink>
            <SmartLink href={links.github} className={btn.secondary}>
              <GitHubIcon size={16} /> GitHub
            </SmartLink>
            <SmartLink href={links.resume} download className={btn.secondary}>
              <DownloadIcon size={16} /> Resume
            </SmartLink>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="rounded-3xl border border-line bg-surface p-6 md:p-8">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
