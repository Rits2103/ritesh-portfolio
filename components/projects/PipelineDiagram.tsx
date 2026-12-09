/**
 * SmartPrep AI architecture diagram, as accessible inline SVG.
 * Labels come from profile.flagship.diagram. Two layouts: a vertical one for
 * phones and a horizontal one for wider screens.
 */
import type { FlagshipProject } from "@/data/types";

type D = FlagshipProject["diagram"];

function Box({ x, y, w, h, label, accent = false }: { x: number; y: number; w: number; h: number; label: string; accent?: boolean }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        fill={accent ? "var(--accent)" : "var(--surface-2)"}
        stroke={accent ? "var(--accent)" : "var(--line)"}
      />
      <text
        x={x + w / 2}
        y={y + h / 2}
        dominantBaseline="middle"
        textAnchor="middle"
        fontSize={13}
        fontFamily="var(--font-jetbrains), monospace"
        fill={accent ? "var(--on-accent)" : "var(--fg)"}
      >
        {label}
      </text>
    </g>
  );
}

/** Arrow style; each SVG gets its own marker id to avoid duplicate ids in the DOM. */
const arrowStyle = (id: string) => ({ stroke: "var(--muted)", strokeWidth: 1.5, markerEnd: `url(#${id})`, fill: "none" });

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 10 5 0 10z" fill="var(--muted)" />
      </marker>
    </defs>
  );
}

export default function PipelineDiagram({ d }: { d: D }) {
  const desc = `Data flow: ${d.input} → ${d.prompts} → ${d.llm} → ${d.json} → ${d.scoring} → ${d.ui}. A feedback loop labelled "${d.loop}" returns from the output to the prompt templates.`;
  return (
    <figure className="rounded-2xl border border-line bg-bg p-4 md:p-6">
      {/* Wide layout */}
      <svg viewBox="0 0 880 250" role="img" aria-label={desc} className="hidden w-full md:block">
        <Defs id="arrow-wide" />
        <Box x={10} y={30} w={150} h={56} label={d.input} />
        <Box x={200} y={30} w={160} h={56} label={d.prompts} />
        <Box x={400} y={30} w={120} h={56} label={d.llm} accent />
        <Box x={560} y={30} w={170} h={56} label={d.json} />
        <path d="M160 58H196M360 58H396M520 58H556" {...arrowStyle("arrow-wide")} />
        <Box x={490} y={140} w={380} h={56} label={d.scoring} />
        <path d="M645 86V136" {...arrowStyle("arrow-wide")} />
        <Box x={10} y={140} w={430} h={56} label={d.ui} />
        <path d="M490 168H444" {...arrowStyle("arrow-wide")} />
        {/* Tuning loop back to prompts */}
        <path d="M730 58H800V10H280V26" {...arrowStyle("arrow-wide")} strokeDasharray="5 5" />
        <text x={540} y={24} textAnchor="middle" fontSize={12} fontFamily="var(--font-jetbrains), monospace" fill="var(--accent-ink)">
          ↺ {d.loop}
        </text>
      </svg>

      {/* Narrow layout */}
      <svg viewBox="0 0 320 520" role="img" aria-label={desc} className="w-full md:hidden">
        <Defs id="arrow-narrow" />
        {[d.input, d.prompts, d.llm, d.json, d.scoring, d.ui].map((label, i) => (
          <g key={label}>
            <Box x={20} y={10 + i * 85} w={250} h={52} label={label.length > 30 ? label.replace("Scoring: ", "") : label} accent={i === 2} />
            {i < 5 && <path d={`M145 ${62 + i * 85}V${91 + i * 85}`} {...arrowStyle("arrow-narrow")} />}
          </g>
        ))}
        <path d="M270 291H300V121H274" {...arrowStyle("arrow-narrow")} strokeDasharray="5 5" />
        <text x={306} y={206} fontSize={11} fontFamily="var(--font-jetbrains), monospace" fill="var(--accent-ink)" transform="rotate(90 306 206)" textAnchor="middle">
          ↺ {d.loop}
        </text>
      </svg>
      <figcaption className="mt-3 font-mono text-xs text-muted">fig. 1: question generation &amp; answer evaluation pipeline</figcaption>
    </figure>
  );
}
