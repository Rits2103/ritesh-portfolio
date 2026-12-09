import { profile } from "@/data/profile";
import SmartLink from "@/components/ui/SmartLink";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";

export default function Footer() {
  const { links, name } = profile;
  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {name}. Built with Next.js.
        </p>
        <div className="flex items-center gap-4">
          <SmartLink href={links.github} aria-label="GitHub" className="inline-flex size-11 items-center justify-center hover:text-fg">
            <GitHubIcon size={18} />
          </SmartLink>
          <SmartLink href={links.linkedin} aria-label="LinkedIn" className="inline-flex size-11 items-center justify-center hover:text-fg">
            <LinkedInIcon size={18} />
          </SmartLink>
          <a href="#top" className="inline-flex min-h-11 items-center px-2 hover:text-fg">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
