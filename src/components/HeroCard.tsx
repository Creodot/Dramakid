"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowIcon } from "./ui";

type Slide = { tag: string; title: string; meta: string; image: string; href: string };

/** Small white event card in the hero's bottom-right corner, with prev/next arrows. */
export function HeroCard({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const s = slides[i];
  const go = (d: number) => setI((v) => (v + d + slides.length) % slides.length);

  return (
    <div className="w-[17.5rem] rounded-2xl bg-cream p-2.5" aria-roledescription="carousel">
      <Link href={s.href} className="flex gap-3">
        <span className="relative size-24 shrink-0 overflow-hidden rounded-xl">
          <Image src={s.image} alt="" fill sizes="96px" className="object-cover" />
        </span>
        <span className="flex flex-col gap-1.5 py-1">
          <span className="w-fit rounded-full bg-sun px-2 py-0.5 text-[11px] font-semibold uppercase text-navy">{s.tag}</span>
          <span className="text-[15px] font-semibold leading-tight text-navy">{s.title}</span>
        </span>
      </Link>
      <div className="mt-2 flex items-center justify-between border-t border-navy/10 px-1 pt-2">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-ink">{s.meta}</span>
        <span className="flex gap-1">
          <button type="button" onClick={() => go(-1)} aria-label="Previous" className="grid size-7 place-items-center rounded-full text-navy hover:bg-white">
            <ArrowIcon className="size-3.5 rotate-180" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next" className="grid size-7 place-items-center rounded-full text-navy hover:bg-white">
            <ArrowIcon className="size-3.5" />
          </button>
        </span>
      </div>
    </div>
  );
}
