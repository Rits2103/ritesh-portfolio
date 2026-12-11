/**
 * Hero: who, what, why (value prop), and the next step (CTAs).
 * The name renders immediately (no entrance animation) so it's a fast LCP.
 */
import { profile } from "@/data/profile";
import SmartLink, { hasUrl } from "@/components/ui/SmartLink";
import { ArrowDownIcon, DownloadIcon, GitHubIcon, LinkedInIcon, SparkIcon } from "@/components/ui/Icons";
import { btn, iconBtn, monoLabel } from "@/components/ui/styles";
import Reveal from "@/components/ui/Reveal";
import RoleRotator from "./RoleRotator";
import Portrait from "./Portrait";
import HeroLight from "./HeroLight";
import Magnet from "@/components/ui/bits/Magnet";
import ShinyText from "@/components/ui/bits/ShinyText";

export default function Hero() {
  const { hero, links, name } = profile;
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Background: faint grid that fades out, plus one accent glow */}
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div aria-hidden className="absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
      <HeroLight />

      <div className="container-page relative grid items-center gap-12 pb-16 pt-10 md:grid-cols-[1.35fr_1fr] md:pb-28 md:pt-20">
        <div className="order-2 md:order-1">
          <p className={monoLabel}>
            <ShinyText>{`// ${hero.greeting}`}</ShinyText>
          </p>
          <h1 id="hero-title" className="mt-3 font-display text-[2.75rem] font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-[5.5rem]">
            {name}
          </h1>
          <p className="mt-5 font-display text-2xl font-medium sm:text-3xl">
            <RoleRotator roles={hero.roles} />
          </p>
          <p className="mt-5 max-w-xl text-lg text-muted text-balance md:text-xl">{hero.valueProp}</p>

          <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
            <Magnet>
              <a href="#ask" className={btn.primary}>
                <SparkIcon size={16} /> Ask my AI
              </a>
            </Magnet>
            <Magnet>
              <a href="#projects" className={btn.secondary}>
                <ArrowDownIcon size={16} /> View projects
              </a>
            </Magnet>
            {hasUrl(links.resume) && (
              <Magnet>
                <SmartLink href={links.resume} download className={btn.secondary}>
                  <DownloadIcon size={16} /> Download resume
                </SmartLink>
              </Magnet>
            )}
          </Reveal>

          <Reveal delay={0.2} className="mt-6 flex items-center gap-3">
            <SmartLink href={links.github} className={iconBtn} aria-label="GitHub profile">
              <GitHubIcon size={18} />
            </SmartLink>
            <SmartLink href={links.linkedin} className={iconBtn} aria-label="LinkedIn profile">
              <LinkedInIcon size={18} />
            </SmartLink>
            <span className="ml-2 inline-flex items-center gap-2 text-sm text-muted">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
              </span>
              {hero.availability}
            </span>
          </Reveal>
        </div>

        <div className="order-1 md:order-2">
          <Portrait />
        </div>
      </div>
    </section>
  );
}
