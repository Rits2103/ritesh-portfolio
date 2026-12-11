"use client";

/** Navbar button that turns Game Mode on/off. */
import { useSyncExternalStore } from "react";
import { isGameOn, subscribe, toggleGameMode } from "@/lib/gameMode";
import { GamepadIcon } from "@/components/ui/Icons";
import { iconBtn } from "@/components/ui/styles";

export default function GameToggle() {
  const on = useSyncExternalStore(subscribe, isGameOn, () => false);
  return (
    <button
      type="button"
      onClick={toggleGameMode}
      aria-pressed={on}
      aria-label={on ? "Turn off Game Mode" : "Turn on Game Mode"}
      title="Game Mode"
      className={`${iconBtn} ${on ? "!border-accent !text-accent-ink shadow-[0_0_18px_2px_var(--glow)]" : ""}`}
    >
      <GamepadIcon size={18} />
    </button>
  );
}
