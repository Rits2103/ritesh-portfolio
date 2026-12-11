"use client";

/**
 * Adapted from React Bits "BlurText": words fade in from a blur, one after
 * another, the first time the text scrolls into view. Screen readers get the
 * plain string.
 */
import { motion } from "framer-motion";

export default function BlurText({ text, stagger = 0.06 }: { text: string; stagger?: number }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.5, delay: i * stagger, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
            {i < words.length - 1 && " "}
          </motion.span>
        ))}
      </span>
    </>
  );
}
