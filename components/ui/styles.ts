/** Shared Tailwind class recipes, so buttons/chips look identical everywhere. */

const btnBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,color,border-color,transform,box-shadow] duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";

export const btn = {
  primary: `${btnBase} bg-accent text-on-accent shadow-[0_0_0_0_var(--glow)] hover:shadow-[0_0_28px_4px_var(--glow)]`,
  secondary: `${btnBase} border border-line bg-surface text-fg hover:border-accent-ink/60`,
  ghost: `${btnBase} text-muted hover:text-fg`,
};

export const iconBtn =
  "inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors duration-200 hover:text-fg hover:border-accent-ink/60";

export const chip =
  "inline-flex items-center rounded-full border border-line bg-surface-2 px-3 py-1 text-xs font-medium text-fg";

export const card = "rounded-2xl border border-line bg-surface";

export const monoLabel = "font-mono text-xs uppercase tracking-[0.14em] text-accent-ink";
