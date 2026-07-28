"use client";

import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
        setTimeout(() => setSent(false), 3000);
        (e.target as HTMLFormElement).reset();
      }}
      className="rounded-[20px] border border-line bg-white p-7 sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" />
        <Field id="email" label="Email address" type="email" />
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field id="phone" label="Phone" />
        <Field id="subject" label="Subject" />
      </div>
      <div className="mt-5">
        <Field id="message" label="How can we help?" textarea />
      </div>
      <button type="submit" className="btn btn-green mt-6">
        {sent ? "Message sent ✓" : "Send Message"} <span>→</span>
      </button>
      <p className="mt-3 text-[0.82rem] text-muted">We usually respond within one business day.</p>
    </form>
  );
}

function Field({ id, label, type = "text", textarea = false }: { id: string; label: string; type?: string; textarea?: boolean }) {
  const base =
    "peer w-full rounded-xl border border-line bg-cream/40 px-4 py-3 text-ink outline-none transition focus:border-green focus:bg-white focus:ring-4 focus:ring-green/10";
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} required placeholder=" " rows={5} className={base} />
      ) : (
        <input id={id} type={type} required placeholder=" " className={base} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-3 top-3 bg-transparent px-1 text-muted transition-all duration-200 peer-focus:-top-2.5 peer-focus:bg-white peer-focus:text-[0.75rem] peer-focus:text-green-deep peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:text-[0.75rem]"
      >
        {label}
      </label>
    </div>
  );
}
