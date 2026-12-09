"use client";

/**
 * Shared chat state, so the in-page section and the floating widget show the
 * same conversation. A tiny external store used via useSyncExternalStore.
 */
import { useSyncExternalStore } from "react";
import { profile } from "@/data/profile";

export type Msg = { role: "user" | "assistant"; content: string };
type State = { messages: Msg[]; pending: boolean };

let state: State = { messages: [], pending: false };
const listeners = new Set<() => void>();
const SERVER_STATE: State = { messages: [], pending: false };

function set(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

export function useChat() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
    () => SERVER_STATE,
  );
}

/** Send a question and stream the reply into the last assistant message. */
export async function ask(question: string) {
  const q = question.trim().slice(0, 1000);
  if (!q || state.pending) return;

  const history: Msg[] = [...state.messages, { role: "user", content: q }];
  set({ messages: [...history, { role: "assistant", content: "" }], pending: true });

  const update = (content: string) => {
    const msgs = state.messages.slice();
    msgs[msgs.length - 1] = { role: "assistant", content };
    set({ messages: msgs });
  };

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history }),
    });
    if (!res.body) throw new Error("no body");
    // Error responses (429/503) are plain-text friendly messages too.
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let text = "";
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      text += decoder.decode(value, { stream: true });
      update(text);
    }
    if (!text.trim()) update(profile.chat.fallback);
  } catch {
    update(profile.chat.fallback);
  } finally {
    set({ pending: false });
  }
}

export function resetChat() {
  if (!state.pending) set({ messages: [] });
}
