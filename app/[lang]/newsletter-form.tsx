"use client";
import { useActionState } from "react";
import type { Dict, Locale } from "../dictionary";
import { subscribe } from "./newsletter";
import ScrambleText from "./scramble-text";

export default function NewsletterForm({ lang, t }: { lang: Locale; t: Dict["newsletter"] }) {
  const [result, action, pending] = useActionState(subscribe.bind(null, lang), null);
  return (
    <section className="mt-16 rounded-2xl border border-foreground/15 p-8 md:mt-24 md:p-12">
      <h2 className="text-3xl md:text-4xl">
        <ScrambleText text={t.title} />
      </h2>
      <p className="mt-4 max-w-prose text-lg text-foreground/80">{t.body}</p>
      {result === "ok" ? (
        <p role="status" className="mt-6 font-medium text-accent-ink">{t.ok}</p>
      ) : (
        <form action={action} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor={`email-${lang}`} className="block text-sm font-medium">{t.label}</label>
            <input
              id={`email-${lang}`}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={t.placeholder}
              className="mt-1 w-full rounded-full border border-foreground/25 bg-background px-5 py-3"
            />
          </div>
          {/* honeypot */}
          <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
          <button
            disabled={pending}
            className="rounded-full bg-foreground px-5 py-3 font-sans font-medium text-background transition-colors hover:bg-accent hover:text-foreground disabled:opacity-60"
          >
            {t.button}
          </button>
        </form>
      )}
      <p aria-live="polite" className="mt-3 text-sm text-red-700">
        {result === "invalid" ? t.invalid : result === "error" ? t.error : ""}
      </p>
    </section>
  );
}
