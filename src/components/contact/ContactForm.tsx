"use client";

import { FormEvent, useState } from "react";
import { FadeIn } from "@/components/ui/primitives";

type ContactFormProps = {
  content: Record<string, string>;
};

export function ContactForm({ content }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <FadeIn>
        <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-8 text-center">
          <p className="text-emerald-300">{content["contact.form.success"]}</p>
        </div>
      </FadeIn>
    );
  }

  return (
    <FadeIn>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-white">{content["contact.form.title"]}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            required
            name="name"
            placeholder={content["contact.form.name"]}
            className="rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/50 focus:outline-none"
          />
          <input
            required
            type="email"
            name="email"
            placeholder={content["contact.form.email"]}
            className="rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/50 focus:outline-none"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            name="phone"
            placeholder={content["contact.form.phone"]}
            className="rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/50 focus:outline-none"
          />
          <input
            name="service"
            placeholder={content["contact.form.service"]}
            className="rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/50 focus:outline-none"
          />
        </div>
        <textarea
          required
          name="message"
          rows={5}
          placeholder={content["contact.form.message"]}
          className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/50 focus:outline-none"
        />
        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110 sm:w-auto"
        >
          {content["contact.form.submit"]}
        </button>
      </form>
    </FadeIn>
  );
}
