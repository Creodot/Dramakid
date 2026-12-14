"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/content";
import { externalLinkProps } from "./ui";

const menu = [...nav, { label: "Own a Franchise", href: site.franchiseUrl }];

/**
 * Floating navigation: logo, links and the Find a Class button.
 * Scrolling down collapses it to logo + button; scrolling up expands it again.
 */
export function Header() {
  const [collapsed, setCollapsed] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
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

  const expanded = !collapsed || open || keyboardFocus;

  return (
    <header
      onFocusCapture={(event) => {
        // Expanding on pointer focus would move the CTA between pointerdown and click.
        if (event.target.matches(":focus-visible")) setKeyboardFocus(true);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocus(false);
      }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-6 md:pt-9"
    >
      <div className="pointer-events-auto flex max-w-full flex-col">
        <div className="flex items-center nav-frame bg-[#fffdf7] px-1.5 py-1 md:p-2">
          <Link href="/" aria-label="Drama Kids home" className="shrink-0 px-1.5 py-2 md:px-4">
            <Image src="/images/drama-kids-logo.svg" alt="Drama Kids" width={194} height={51} className="h-6 w-auto sm:h-8 md:h-9" preload />
          </Link>

          <nav aria-label="Primary" className="nav-links hidden xl:block" inert={!expanded}>
            <ul className="flex w-max items-center gap-0.5 whitespace-nowrap px-3">
              {menu.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    {...externalLinkProps(item.href)}
                    className="nav-item block px-3.5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.04em] text-navy"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/find-a-class"
            className="nav-button ml-1 shrink-0 bg-sun px-2 py-3 text-[11px] sm:px-5 sm:text-[13px] font-semibold uppercase tracking-[0.04em] text-navy"
          >
            Find a Class
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="nav-button ml-2 grid size-11 shrink-0 place-items-center bg-navy text-cream xl:hidden"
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
          <nav id="mobile-nav" aria-label="Mobile" className="mt-2 nav-frame bg-cream p-3 xl:hidden">
            <ul className="flex flex-col">
              {menu.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    {...externalLinkProps(item.href)}
                    className="nav-item block px-4 py-3 text-lg font-semibold text-navy"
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
