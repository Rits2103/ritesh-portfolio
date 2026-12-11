"use client";

/**
 * Sticky top bar: monogram, section links (desktop), ⌘K hint, theme toggle,
 * and the always-visible Recruiter Mode pill. On mobile, links move into a sheet.
 */
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { sections } from "@/lib/site";
import { openOverlay } from "@/lib/events";
import ThemeToggle from "./ThemeToggle";
import GameToggle from "@/components/game/GameToggle";
import { BoltIcon, CloseIcon, MenuIcon, SearchIcon } from "@/components/ui/Icons";
import { iconBtn } from "@/components/ui/styles";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/75 backdrop-blur-md">
      <nav aria-label="Main" className="container-page flex h-16 items-center gap-3">
        <a
          href="#top"
          className="mr-auto flex min-h-11 min-w-11 items-center gap-2 font-display text-lg font-semibold tracking-tight"
          aria-label={`${profile.name}, back to top`}
        >
          <span className="grid size-8 place-items-center rounded-lg bg-accent text-sm font-bold text-on-accent">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.shortName}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-fg">
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => openOverlay("palette")}
          className="hidden min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-3 text-xs text-muted transition-colors hover:text-fg md:inline-flex"
          aria-label="Open command palette (Ctrl or Command + K)"
        >
          <SearchIcon size={14} />
          <kbd className="font-mono">Ctrl K</kbd>
        </button>

        <GameToggle />
        <ThemeToggle />

        <button
          type="button"
          onClick={() => openOverlay("recruiter")}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-accent px-4 text-sm font-semibold text-on-accent transition-shadow hover:shadow-[0_0_24px_2px_var(--glow)]"
        >
          <BoltIcon size={15} />
          <span>
            Recruiter<span className="hidden sm:inline"> Mode</span>
          </span>
        </button>

        <button
          type="button"
          className={`${iconBtn} lg:hidden`}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-line bg-bg lg:hidden">
          <ul className="container-page grid gap-1 py-3">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-3 font-display text-lg text-fg hover:bg-surface"
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openOverlay("palette");
                }}
                className="flex min-h-11 w-full items-center gap-2 rounded-xl px-3 text-left text-muted hover:bg-surface"
              >
                <SearchIcon size={16} /> Quick jump…
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
