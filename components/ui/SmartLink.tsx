/**
 * The ONLY way the site renders a profile link.
 * If `href` is null/empty it renders nothing, so a missing URL can never
 * produce a dead or placeholder link. External links open in a new tab safely.
 */
import type { AnchorHTMLAttributes, ReactNode } from "react";
import type { Url } from "@/data/types";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: Url | undefined;
  children: ReactNode;
};

export function hasUrl(href: Url | undefined): href is string {
  return typeof href === "string" && href.trim().length > 0;
}

export default function SmartLink({ href, children, ...rest }: Props) {
  if (!hasUrl(href)) return null;
  const external = /^https?:\/\//.test(href);
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}
