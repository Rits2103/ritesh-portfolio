"use client";

/**
 * Command palette (Ctrl/Cmd + K): jump to sections and run quick actions.
 * Keyboard: type to filter, ↑/↓ to move, Enter to run, Esc to close.
 */
import { useEffect, useMemo, useState } from "react";
import { profile } from "@/data/profile";
import { sections } from "@/lib/site";
import { onOpenOverlay, openOverlay } from "@/lib/events";
import { hasUrl } from "@/components/ui/SmartLink";
import Modal from "@/components/ui/Modal";
import { toggleTheme } from "./ThemeToggle";
import { toggleGameMode } from "@/lib/gameMode";
import { SearchIcon } from "@/components/ui/Icons";

type Command = { id: string; label: string; group: string; run: () => void };

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", `#${id}`);
}

function buildCommands(): Command[] {
  const { links } = profile;
  const cmds: Command[] = sections.map((s) => ({
    id: `go-${s.id}`,
    label: `Go to ${s.label}`,
    group: "Sections",
    run: () => goTo(s.id),
  }));
  cmds.push(
    { id: "recruiter", label: "Open Recruiter Mode (30-second summary)", group: "Actions", run: () => openOverlay("recruiter") },
    { id: "chat", label: "Ask my AI a question", group: "Actions", run: () => openOverlay("chat") },
    { id: "theme", label: "Toggle light / dark theme", group: "Actions", run: toggleTheme },
    { id: "game", label: "Toggle Game Mode 🎮", group: "Actions", run: toggleGameMode },
    {
      id: "copy-email",
      label: `Copy email (${links.email})`,
      group: "Actions",
      run: () => void navigator.clipboard?.writeText(links.email),
    },
  );
  if (hasUrl(links.resume)) cmds.push({ id: "resume", label: "Download resume", group: "Links", run: () => window.open(links.resume!, "_blank") });
  if (hasUrl(links.github)) cmds.push({ id: "github", label: "Open GitHub", group: "Links", run: () => window.open(links.github!, "_blank", "noopener") });
  if (hasUrl(links.linkedin)) cmds.push({ id: "linkedin", label: "Open LinkedIn", group: "Links", run: () => window.open(links.linkedin!, "_blank", "noopener") });
  return cmds;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const commands = useMemo(() => buildCommands(), []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter((c) => c.label.toLowerCase().includes(q)) : commands;
  }, [commands, query]);

  // Global shortcut + open requests from the navbar
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    const off = onOpenOverlay("palette", () => setOpen(true));
    return () => {
      window.removeEventListener("keydown", onKey);
      off();
    };
  }, []);

  // Keep the keyboard-selected option visible when the list scrolls.
  const activeId = results[active]?.id;
  useEffect(() => {
    if (open && activeId) document.getElementById(`cmd-${activeId}`)?.scrollIntoView({ block: "nearest" });
  }, [open, activeId]);

  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
  };

  const run = (cmd: Command | undefined) => {
    if (!cmd) return;
    close();
    // Let the dialog close (and focus restore) before scrolling or opening another overlay.
    requestAnimationFrame(cmd.run);
  };

  return (
    <Modal open={open} onClose={close} labelledBy="palette-title" className="mx-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))]">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl">
        <h2 id="palette-title" className="sr-only">
          Command palette
        </h2>
        <div className="flex items-center gap-3 border-b border-line px-4">
          <SearchIcon size={18} className="text-muted" />
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
            aria-label="Search sections and actions"
            placeholder="Jump to a section or run an action…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((i) => Math.min(i + 1, results.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((i) => Math.max(i - 1, 0));
              } else if (e.key === "Enter") {
                e.preventDefault();
                run(results[active]);
              }
            }}
            className="h-14 w-full bg-transparent text-base text-fg outline-none placeholder:text-muted focus-visible:outline-none"
          />
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
        </div>
        <ul id="palette-list" role="listbox" aria-label="Commands" className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matches.</li>}
          {results.map((cmd, i) => (
            <li
              key={cmd.id}
              id={`cmd-${cmd.id}`}
              role="option"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onClick={() => run(cmd)}
              className={`flex min-h-11 cursor-pointer items-center justify-between rounded-xl px-3 text-sm ${
                i === active ? "bg-surface-2 text-fg" : "text-muted"
              }`}
            >
              <span>{cmd.label}</span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{cmd.group}</span>
            </li>
          ))}
        </ul>
      </div>
    </Modal>
  );
}
