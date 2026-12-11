import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono, Press_Start_2P } from "next/font/google";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import MotionProvider from "@/components/layout/MotionProvider";
import ClickSpark from "@/components/ui/bits/ClickSpark";
import GameMode from "@/components/game/GameMode";
import "./globals.css";

// Self-hosted at build time by next/font: no layout shift, no runtime request to Google.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Pixel font is only used in Game Mode, so it is not preloaded.
const pixel = Press_Start_2P({ subsets: ["latin"], variable: "--font-press-start", display: "swap", weight: "400", preload: false });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", weight: ["400", "500"] });

const url = siteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: profile.seo.title,
  description: profile.seo.description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title: profile.seo.title,
    description: profile.seo.description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: profile.seo.title, description: profile.seo.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0d" },
    { media: "(prefers-color-scheme: light)", color: "#f7f6f2" },
  ],
};

/** Runs before paint: applies the saved theme (dark by default) so there's no flash. */
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;if(localStorage.getItem("game-mode")==="on")document.documentElement.dataset.game="on"}catch(e){}`;

/** Structured data so search engines understand who this page is about. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.links.email}`,
  url,
  address: { "@type": "PostalAddress", addressLocality: "Nashik", addressRegion: "Maharashtra", addressCountry: "IN" },
  alumniOf: profile.education.school,
  sameAs: [profile.links.github, profile.links.linkedin].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${bricolage.variable} ${inter.variable} ${mono.variable} ${pixel.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
        <ClickSpark />
        <GameMode />
      </body>
    </html>
  );
}
