"use client";

/**
 * Floating "Ask my AI" button + chat sheet, available anywhere on the page.
 * Hidden while the hero or the in-page chat section is on screen (no duplicate UI).
 * The panel's code is loaded only when first opened.
 */
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { onOpenOverlay } from "@/lib/events";
import Modal from "@/components/ui/Modal";
import { CloseIcon, SparkIcon } from "@/components/ui/Icons";
import { iconBtn } from "@/components/ui/styles";

const ChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });

export default function ChatFab() {
  const [open, setOpen] = useState(false);
  // Hidden while the hero (which has its own "Ask my AI" button) or the chat section is on screen.
  const [sectionVisible, setSectionVisible] = useState(true);

  useEffect(() => onOpenOverlay("chat", () => setOpen(true)), []);

  useEffect(() => {
    const targets = ["top", "ask"].map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target, e.isIntersecting));
        setSectionVisible([...visible.values()].some(Boolean));
      },
      { threshold: 0.15 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-hidden={sectionVisible}
        tabIndex={sectionVisible ? -1 : 0}
        className={`fixed bottom-5 right-5 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-5 font-semibold text-on-accent shadow-[0_8px_30px_-6px_var(--glow)] transition-all duration-300 hover:shadow-[0_0_36px_4px_var(--glow)] ${
          sectionVisible ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"
        }`}
      >
        <SparkIcon size={18} />
        Ask my AI
      </button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        labelledBy="chat-dialog-title"
        className="mt-auto h-[85dvh] w-full sm:mb-5 sm:ml-auto sm:mr-5 sm:h-[38rem] sm:w-[26rem]"
      >
        <div className="flex h-full flex-col overflow-hidden rounded-t-3xl border border-line bg-surface sm:rounded-3xl">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <h2 id="chat-dialog-title" className="font-display text-lg font-semibold">
              {profile.chat.heading}
            </h2>
            <button type="button" onClick={() => setOpen(false)} className={iconBtn} aria-label="Close chat">
              <CloseIcon size={18} />
            </button>
          </div>
          <ChatPanel idPrefix="fab-chat" autoFocus className="flex-1" />
        </div>
      </Modal>
    </>
  );
}
