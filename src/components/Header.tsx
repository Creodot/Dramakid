"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/content";
import { externalLinkProps } from "./ui";

const menu = [...nav, { label: "Own a Franchise", href: site.franchiseUrl }];

/**
 * One floating pill: logo, links and the Find a Class button.
 * Scrolling down collapses it to logo + button; scrolling up expands it again.
 */
export function Header() {
  const [collapsed, setCollapsed] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const anchorY = useRef(0);
  const isCollapsed = useRef(false);
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState(pathname);
  // Close the mobile menu whenever the route changes (logo, Find a Class, back button).
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  // Collapse only after a deliberate scroll: 24px down or 80px up from where the direction last changed.
  // Clamping ignores rubber-band overscroll; below xl there are no links to hide, so it never collapses.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1280px)");
    let frame = 0;
    const set = (value: boolean, y: number) => {
      isCollapsed.current = value;
      setCollapsed(value);
      anchorY.current = y;
    };
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.min(Math.max(window.scrollY, 0), max);
      setScrolled(y > 40);
      const delta = y - anchorY.current;
      if (y < 80 || !wide.matches) set(false, y);
      else if (!isCollapsed.current && delta > 24) set(true, y);
      else if (isCollapsed.current && delta < -80) set(false, y);
      // Keep the anchor at the furthest point in the current direction so reversals measure from there.
      else if (isCollapsed.current ? delta > 0 : delta < 0) anchorY.current = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const expanded = !collapsed || open;

  return (
    <header
      onFocusCapture={() => {
        isCollapsed.current = false;
        setCollapsed(false);
      }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-5"
    >
      <div className="pointer-events-auto flex max-w-full flex-col">
        <div
          className={`flex items-center rounded-full py-2 pl-2 pr-2.5 backdrop-blur-md transition-[background-color,box-shadow] duration-500 ${
            scrolled ? "bg-navy/85 shadow-[0_10px_30px_rgb(27_42_73/0.25)]" : "bg-navy/60"
          }`}
        >
          <Link href="/" aria-label="Drama Kids home" className="shrink-0 rounded-full px-4 py-2">
            <Image src={site.logo} alt="Drama Kids" width={194} height={51} className="h-8 w-auto md:h-9" preload />
          </Link>

          {/* Links: the 0fr/1fr grid column animates the width open and shut. */}
          <div
            className={`hidden transition-[grid-template-columns,opacity] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] xl:grid ${
              expanded ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0"
            }`}
            aria-hidden={!expanded}
          >
            <nav aria-label="Primary" className="min-w-0 overflow-hidden">
              <ul className="flex items-center gap-0.5 whitespace-nowrap px-3">
                {menu.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      tabIndex={expanded ? undefined : -1}
                      {...externalLinkProps(item.href)}
                      className="block rounded-full px-3.5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.04em] text-cream transition-colors hover:bg-cream hover:text-navy"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <span className={`transition-[width] duration-500 ${expanded ? "w-0" : "w-0 xl:w-3"}`} />

          <Link
            href="/find-a-class"
            className="shrink-0 rounded-full bg-sun px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.04em] text-navy transition-colors hover:bg-cream"
          >
            Find a Class
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="ml-1 grid size-11 shrink-0 place-items-center rounded-full bg-white/15 text-cream xl:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-0.5 w-4 bg-current transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-4 bg-current transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="mt-2 rounded-3xl bg-cream p-3 shadow-xl xl:hidden">
            <ul className="flex flex-col">
              {menu.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    {...externalLinkProps(item.href)}
                    className="block rounded-2xl px-4 py-3 text-lg font-semibold text-navy hover:bg-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
