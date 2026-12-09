/**
 * Tiny window-event bus so unrelated client components (navbar, command
 * palette, hero) can open the same overlays without shared React context.
 */
export type OverlayName = "recruiter" | "chat" | "palette";

const EVENT = "portfolio:open";

export function openOverlay(name: OverlayName) {
  window.dispatchEvent(new CustomEvent<OverlayName>(EVENT, { detail: name }));
}

/** Subscribe to one overlay's open requests. Returns an unsubscribe function. */
export function onOpenOverlay(name: OverlayName, handler: () => void) {
  const listener = (e: Event) => {
    if ((e as CustomEvent<OverlayName>).detail === name) handler();
  };
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
