/** Section header: a mono "// key" label above a display heading. */
import Reveal from "./Reveal";
import { monoLabel } from "./styles";
import BlurText from "./bits/BlurText";

type Props = { id: string; label: string; title: string; intro?: string };

export default function SectionHeading({ id, label, title, intro }: Props) {
  return (
    <Reveal className="mb-10 max-w-2xl md:mb-14">
      <p className={monoLabel}>{`// ${label}`}</p>
      <h2 id={`${id}-title`} className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance md:text-5xl">
        <BlurText text={title} />
      </h2>
      {intro && <p className="mt-4 text-base text-muted md:text-lg">{intro}</p>}
    </Reveal>
  );
}
