/** Standard page section wrapper: landmark, spacing, and aria-labelledby wiring. */
import type { ReactNode } from "react";

type Props = { id: string; children: ReactNode; className?: string };

export default function Section({ id, children, className = "" }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-16 md:py-24 ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}
