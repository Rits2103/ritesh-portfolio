"use client";

/**
 * Rotating role line. Screen readers get the full list once (sr-only);
 * the animated word is aria-hidden so it isn't re-announced every few seconds.
 * With reduced motion it stops rotating and shows all roles in one line.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export default function RoleRotator({ roles }: { roles: string[] }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce || roles.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2800);
    return () => clearInterval(t);
  }, [reduce, roles.length]);

  if (reduce) {
    return <span className="text-accent-ink">{roles.join(" · ")}</span>;
  }

  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden className="relative inline-flex h-[1.25em] overflow-hidden align-bottom">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={roles[i]}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="whitespace-nowrap text-accent-ink"
          >
            {roles[i]}
          </motion.span>
        </AnimatePresence>
        <span className="caret ml-0.5 text-accent-ink">_</span>
      </span>
    </>
  );
}
