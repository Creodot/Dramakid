"use client";

import { useState, type FormEvent } from "react";

const topics = [
  "General inquiry",
  "Interested in a class",
  "Bringing Drama Kids to my child's school",
  "Teaching with Drama Kids",
  "Other",
];

const field =
  "w-full rounded-2xl bg-cream px-4 py-3.5 text-navy ring-1 ring-navy/10 placeholder:text-ink/50 focus:outline-none focus:ring-2 focus:ring-sun";

const fieldLabel = "flex flex-col gap-2 text-sm font-semibold text-navy";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: connect to the form backend (email service or CRM) before launch.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start justify-center gap-4 rounded-2xl bg-mint/60 p-10" role="status">
        <h2 className="text-3xl">Thanks! Your message is on its way.</h2>
        <p className="text-navy/80">We&apos;ll get back to you as soon as we can.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl bg-white p-6 md:grid-cols-2 md:p-10">
      <h2 className="text-3xl md:col-span-2">Send us a message</h2>
      <label className={fieldLabel}>
        First name
        <input name="firstName" required autoComplete="given-name" className={field} />
      </label>
      <label className={fieldLabel}>
        Last name
        <input name="lastName" required autoComplete="family-name" className={field} />
      </label>
      <label className={fieldLabel}>
        Email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className={fieldLabel}>
        Phone
        <input name="phone" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className={fieldLabel}>
        Zip code
        <input name="zip" inputMode="numeric" autoComplete="postal-code" className={field} />
      </label>
      <label className={fieldLabel}>
        What is this about?
        <select name="topic" className={field} defaultValue={topics[0]}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className={`${fieldLabel} md:col-span-2`}>
        Your message
        <textarea name="message" rows={5} required className={field} />
      </label>
      <button
        type="submit"
        className="mt-2 h-14 w-fit rounded-full bg-navy px-8 text-[13px] font-semibold tracking-[0.02em] text-cream transition-transform hover:-translate-y-0.5 md:col-span-2"
      >
        Send message
      </button>
    </form>
  );
}
