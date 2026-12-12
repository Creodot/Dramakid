"use client";

import { useState } from "react";
import { testimonials } from "@/lib/content";
import { QuoteMark } from "./ui";

/** Large centred quote that cycles through the featured testimonials. */
export function TestimonialSlider() {
  const featured = testimonials.slice(0, 4);
  const [i, setI] = useState(0);
  const t = featured[i];

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
      <QuoteMark className="h-8 w-10 text-sun" />
      <blockquote key={i} className="reveal text-2xl font-semibold leading-snug text-navy md:text-[32px]">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-coral font-semibold text-navy">{t.name.charAt(0)}</span>
        <span className="text-left">
          <span className="label block">{t.name}</span>
          <span className="text-sm">{t.role}</span>
        </span>
      </div>
      <div className="flex gap-2" role="tablist" aria-label="Choose testimonial">
        {featured.map((f, n) => (
          <button
            key={f.name}
            type="button"
            role="tab"
            aria-selected={n === i}
            aria-label={`Testimonial from ${f.name}`}
            onClick={() => setI(n)}
            className={`h-2 rounded-full transition-all ${n === i ? "w-8 bg-navy" : "w-2 bg-navy/20"}`}
          />
        ))}
      </div>
    </div>
  );
}
