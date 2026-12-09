"use client";

/** Makes every Framer Motion animation respect the OS "reduce motion" setting. */
import { MotionConfig } from "framer-motion";

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
