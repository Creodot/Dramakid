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
      <div className="flex items-center rounded-full bg-white p-1 ring-1 ring-navy/10 focus-within:ring-2 focus-within:ring-navy">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          placeholder="Email address"
          autoComplete="email"
          className="min-w-0 flex-1 bg-transparent px-4 text-sm text-navy placeholder:text-ink/60 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-full bg-navy px-5 py-3 text-[13px] font-semibold text-cream hover:bg-ink"
        >
          Subscribe
        </button>
      </div>
      <label className="flex items-center gap-2 text-xs text-cream/70">
        <input type="checkbox" required className="size-4 accent-sun" />I agree to receive emails from Drama Kids
      </label>
    </form>
  );
}
