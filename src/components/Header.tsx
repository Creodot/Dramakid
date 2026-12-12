"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { nav, site } from "@/lib/content";

const leftNav = nav.slice(0, 3);
const rightNav = nav.slice(3);

const pill =
  "rounded-full px-4 py-2.5 text-[13px] font-semibold uppercase tracking-[0.04em] text-cream transition-colors hover:bg-cream hover:text-navy";

/** Sits on top of each page's photo hero, like the reference: split pill groups around a centred logo. */
export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 px-4 pt-4 md:px-6 md:pt-6">
      <div className="relative flex items-center justify-between gap-3">
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full bg-white/15 p-1 backdrop-blur-md">
            {leftNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={pill}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/"
          aria-label="Drama Kids home"
          className="rounded-full bg-cream px-4 py-1.5 lg:absolute lg:left-1/2 lg:-translate-x-1/2"
        >
          <Image src={site.logo} alt="Drama Kids" width={150} height={50} className="h-9 w-auto md:h-11" priority />
        </Link>

        <div className="flex items-center gap-2">
          <ul className="hidden items-center gap-1 rounded-full bg-white/15 p-1 backdrop-blur-md lg:flex">
            {rightNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={pill}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/find-a-class"
                className="block rounded-full bg-sun px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.04em] text-navy transition-colors hover:bg-cream"
              >
                Find a Class
              </Link>
            </li>
          </ul>
          <Link
            href={site.franchiseUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Own a Drama Kids franchise"
            title="Own a Franchise"
            className="hidden size-12 place-items-center rounded-full bg-white/15 text-cream backdrop-blur-md transition-colors hover:bg-cream hover:text-navy lg:grid"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M4 10 12 4l8 6v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-9Z" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link
            href="/find-a-class"
            className="rounded-full bg-sun px-4 py-2.5 text-[13px] font-semibold uppercase tracking-[0.04em] text-navy lg:hidden"
          >
            Find a Class
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full bg-white/15 text-cream backdrop-blur-md lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 top-0 h-0.5 w-4 bg-current transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-4 bg-current transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="mt-3 rounded-3xl bg-cream p-3 shadow-xl lg:hidden">
          <ul className="flex flex-col">
            {[...leftNav, ...rightNav, { label: "Find a Class", href: "/find-a-class" }, { label: "Own a Franchise", href: site.franchiseUrl }].map(
              (item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-lg font-semibold text-navy hover:bg-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
