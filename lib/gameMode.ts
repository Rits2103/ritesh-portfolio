/**
 * Game Mode store: on/off plus unlocked achievements, persisted in
 * localStorage. Read it with useSyncExternalStore; `<html data-game="on">`
 * drives the CSS side (pixel labels, scanlines).
 */

export type Achievement = { id: string; title: string; detail: string };

export const ACHIEVEMENTS: Achievement[] = [
  { id: "start", title: "Press Start", detail: "Turned on Game Mode" },
  { id: "visit-about", title: "Lore Unlocked", detail: "Read the backstory" },
  { id: "visit-skills", title: "Skill Tree Opened", detail: "Checked the skill tree" },
  { id: "visit-projects", title: "Loot Found", detail: "Found the projects" },
  { id: "visit-experience", title: "XP Gained", detail: "Viewed the work history" },
  { id: "visit-ask", title: "NPC Dialogue", detail: "Found the AI companion" },
  { id: "visit-contact", title: "Final Boss Reached", detail: "Made it to Contact" },
  { id: "lights", title: "Night Vision", detail: "Used the flashlight" },
  { id: "konami", title: "Old School", detail: "↑↑↓↓←→←→ B A" },
  { id: "speedrun", title: "Speedrunner", detail: "Reached Contact in under 20s" },
];

const KEY_ON = "game-mode";
const KEY_ACH = "game-achievements";

let on = false;
let unlocked: string[] = [];
let startedAt = 0;
let loaded = false;
const listeners = new Set<() => void>();
const toastListeners = new Set<(a: Achievement) => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    on = localStorage.getItem(KEY_ON) === "on";
    unlocked = JSON.parse(localStorage.getItem(KEY_ACH) || "[]");
  } catch {
    /* storage blocked: start fresh */
  }
  if (on) startedAt = Date.now();
  document.documentElement.dataset.game = on ? "on" : "off";
}

function save() {
  try {
    localStorage.setItem(KEY_ON, on ? "on" : "off");
    localStorage.setItem(KEY_ACH, JSON.stringify(unlocked));
  } catch {
    /* ignore */
  }
}

const emit = () => listeners.forEach((l) => l());

export function subscribe(cb: () => void) {
  load();
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export const isGameOn = () => (load(), on);
export const getUnlocked = () => (load(), unlocked);
export const gameStartedAt = () => startedAt;

export function setGameMode(next: boolean) {
  load();
  on = next;
  startedAt = next ? Date.now() : 0;
  document.documentElement.dataset.game = next ? "on" : "off";
  save();
  emit();
  if (next) unlock("start");
}

export const toggleGameMode = () => setGameMode(!isGameOn());

/** Unlocks an achievement (only while Game Mode is on) and shows a toast. */
export function unlock(id: string) {
  load();
  if (!on || unlocked.includes(id)) return;
  const a = ACHIEVEMENTS.find((x) => x.id === id);
  if (!a) return;
  unlocked = [...unlocked, id];
  save();
  emit();
  toastListeners.forEach((l) => l(a));
}

export function onAchievement(cb: (a: Achievement) => void) {
  toastListeners.add(cb);
  return () => {
    toastListeners.delete(cb);
  };
}
