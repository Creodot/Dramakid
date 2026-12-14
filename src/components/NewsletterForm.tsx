"use client";

import { useState, type FormEvent } from "react";

export function NewsletterForm() {
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: connect to the newsletter provider before launch.
    setDone(true);
  }

  if (done) {
    return (
      <p role="status" className="rounded-2xl bg-mint/60 px-4 py-3 text-sm font-medium text-navy">
        Thanks for subscribing!
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3">
      <div className="grid gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          placeholder="Email address"
          autoComplete="email"
          className="min-w-0 border-2 border-[#11111a] bg-white px-4 py-3 text-base text-navy placeholder:text-ink"
        />
        <button
          type="submit"
          className="action-link cursor-pointer bg-sun py-3 text-navy hover:bg-mint"
        >
          Subscribe
        </button>
      </div>
      <label className="flex items-start gap-2 text-xs text-cream">
        <input type="checkbox" required className="size-4 shrink-0 accent-sun" />I agree to receive emails from Drama Kids
      </label>
    </form>
  );
}
