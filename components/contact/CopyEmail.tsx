"use client";

import { useState } from "react";
import { CopyIcon } from "@/components/ui/Icons";

/** Small "copy email" button with an announced confirmation. */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* clipboard blocked: the email is still visible to copy manually */
        }
      }}
      className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm text-muted hover:text-fg"
    >
      <CopyIcon size={14} />
      <span aria-live="polite">{copied ? "Copied!" : "Copy"}</span>
    </button>
  );
}
