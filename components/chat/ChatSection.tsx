/** "Ask Ritesh" full section: intro on the left, live chat on the right. */
import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ChatPanel from "./ChatPanel";

export default function ChatSection() {
  const { chat } = profile;
  return (
    <Section id="ask" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 size-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
      <div className="relative grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
        <div>
          <SectionHeading id="ask" label="ask my ai" title={chat.heading} intro={chat.intro} />
          <Reveal>
            <p className="max-w-md text-sm text-muted">{chat.howItWorks}</p>
          </Reveal>
        </div>
        <Reveal>
          <div className="flex h-[32rem] flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_0_80px_-20px_var(--glow)] md:h-[36rem]">
            <div className="flex items-center gap-2 border-b border-line px-5 py-3">
              <span aria-hidden className="size-2 rounded-full bg-accent" />
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">ask-ritesh · grounded on resume</p>
            </div>
            <ChatPanel idPrefix="section-chat" className="flex-1" />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
