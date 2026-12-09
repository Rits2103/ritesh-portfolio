"use client";

/**
 * The chat UI used both in the "Ask Ritesh" section and the floating widget.
 * New messages are announced via an aria-live log; Enter sends, Shift+Enter adds a line.
 */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { ask, resetChat, useChat } from "./chatStore";
import { SendIcon, SparkIcon } from "@/components/ui/Icons";

type Props = { idPrefix: string; autoFocus?: boolean; className?: string };

export default function ChatPanel({ idPrefix, autoFocus = false, className = "" }: Props) {
  const { messages, pending } = useChat();
  const [input, setInput] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const { chat, links } = profile;

  // Keep the latest message in view while streaming.
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  function submit(e?: FormEvent) {
    e?.preventDefault();
    if (!input.trim() || pending) return;
    void ask(input);
    setInput("");
  }

  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Conversation"
        className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 md:p-5"
      >
        {messages.length === 0 && (
          <div className="grid gap-4">
            <div className="flex gap-3">
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                <SparkIcon size={15} />
              </span>
              <p className="rounded-2xl rounded-tl-sm bg-surface-2 px-4 py-3 text-sm">
                {chat.greeting}
              </p>
            </div>
            <ul className="flex flex-wrap gap-2 pl-11" aria-label="Suggested questions">
              {chat.starters.map((s) => (
                <li key={s}>
                  <button
                    type="button"
                    onClick={() => void ask(s)}
                    className="min-h-11 rounded-full border border-line bg-surface px-4 text-left text-sm text-fg transition-colors hover:border-accent-ink/60"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="flex justify-end">
              <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tr-sm bg-accent px-4 py-3 text-sm text-on-accent">
                <span className="sr-only">You: </span>
                {m.content}
              </p>
            </div>
          ) : (
            <div key={i} className="flex gap-3">
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                <SparkIcon size={15} />
              </span>
              <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tl-sm bg-surface-2 px-4 py-3 text-sm leading-relaxed">
                <span className="sr-only">Assistant: </span>
                {m.content || (
                  <span className="inline-flex gap-1" aria-label="Thinking">
                    <span className="size-1.5 animate-bounce rounded-full bg-muted [animation-delay:-0.2s]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-muted [animation-delay:-0.1s]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-muted" />
                  </span>
                )}
              </p>
            </div>
          ),
        )}
      </div>

      <form onSubmit={submit} className="border-t border-line p-3 md:p-4">
        <div className="flex items-end gap-2 rounded-2xl border border-line bg-bg p-1.5 focus-within:border-accent-ink">
          <label htmlFor={`${idPrefix}-input`} className="sr-only">
            Ask a question about Ritesh
          </label>
          <textarea
            id={`${idPrefix}-input`}
            rows={1}
            value={input}
            autoFocus={autoFocus}
            maxLength={1000}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            placeholder="Ask about Ritesh…"
            className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-3 py-2 text-base outline-none placeholder:text-muted focus-visible:outline-none md:text-sm"
          />
          <button
            type="submit"
            disabled={pending || !input.trim()}
            aria-label="Send question"
            className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-on-accent transition-opacity disabled:opacity-40"
          >
            <SendIcon size={16} />
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 px-1 text-xs text-muted">
          <p>
            {chat.disclaimer}{" "}
            <a href={`mailto:${links.email}`} className="text-accent-ink underline-offset-2 hover:underline">
              {chat.emailCta}
            </a>
          </p>
          {messages.length > 0 && (
            <button type="button" onClick={resetChat} disabled={pending} className="-my-3 min-h-11 shrink-0 px-2 hover:text-fg">
              Clear
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
