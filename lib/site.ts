/**
 * Absolute site URL, used for metadata, Open Graph, sitemap and robots.
 * Priority: NEXT_PUBLIC_SITE_URL (custom domain) → Vercel production URL → localhost.
 */
export function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

/** Section ids, in page order. Used by the navbar and the command palette. */
export const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "ask", label: "Ask my AI" },
  { id: "contact", label: "Contact" },
] as const;
