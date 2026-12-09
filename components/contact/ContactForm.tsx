"use client";

/**
 * Contact form. With a Formspree ID in profile.ts it posts to Formspree;
 * without one it opens the visitor's email app with the message pre-filled.
 */
import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { SendIcon } from "@/components/ui/Icons";
import { btn } from "@/components/ui/styles";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-line bg-bg px-4 py-3 text-base text-fg placeholder:text-muted focus-visible:border-accent-ink focus-visible:outline-none";

export default function ContactForm() {
  const { formspreeId } = profile.contact;
  const email = profile.links.email;
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!formspreeId) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input id="cf-name" name="name" required autoComplete="name" maxLength={100} className={field} />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" maxLength={200} className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea id="cf-message" name="message" required rows={5} maxLength={3000} className={`${field} resize-y`} />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className={btn.primary} disabled={status === "sending"}>
          <SendIcon size={16} /> {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p role="status" className="text-sm text-muted">
          {status === "sent" && "Thanks! Your message was sent. I'll reply by email."}
          {status === "error" && `Couldn't send right now. Please email ${email} directly.`}
        </p>
      </div>
    </form>
  );
}
