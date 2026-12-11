/** Adapted from React Bits "ShinyText": a light sheen that sweeps across text (pure CSS). */
export default function ShinyText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`shiny-text ${className}`}>{children}</span>;
}
