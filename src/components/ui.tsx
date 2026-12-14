import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "navy" | "cream" | "sun";
  className?: string;
};

const variants = {
  navy: "bg-navy text-cream",
  cream: "bg-cream text-navy",
  sun: "bg-sun text-navy",
};

export function ButtonLink({ href, children, variant = "navy", className = "" }: ButtonProps) {
  return (
    <Link
      href={href}
      {...externalLinkProps(href)}
      className={`action-link group inline-flex min-h-14 w-fit items-center justify-center gap-3 py-2 tracking-[0.02em] ${variants[variant]} ${className}`}
    >
      {children}
      <ArrowIcon className="size-3.5 -rotate-45 motion-safe:transition-transform duration-200 group-hover:rotate-0 group-focus-visible:rotate-0" />
    </Link>
  );
}

/** Opens absolute URLs in a new tab; internal routes stay in the same tab. */
export function externalLinkProps(href: string): { target?: string; rel?: string } {
  return href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

/** Zero-padded 1-based position ("01", "02", ...) for numbered cards and lists. */
export function cardNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function QuoteMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 32" className={className} aria-hidden="true" fill="currentColor">
      <path d="M8 32 0 32 8 0h10L12 32H8Zm20 0h-8l8-32h10l-6 32h-4Z" />
    </svg>
  );
}

/** Small translucent pill used on top of photos ("Now enrolling ..."). */
export function Badge({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-medium ${
        tone === "dark" ? "bg-white/15 text-cream backdrop-blur-md" : "bg-white text-navy"
      }`}
    >
      <span className="size-1.5 rounded-full bg-sun" />
      {children}
    </span>
  );
}

/** Uppercase section label + centred heading, the reference's standard section intro. */
export function SectionHeading({
  label,
  title,
  intro,
  align = "center",
}: {
  label?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={`flex flex-col gap-4 ${center ? "mx-auto max-w-2xl items-center text-center" : "max-w-xl"}`}>
      {label && <p className="label">{label}</p>}
      <h2 className="text-4xl md:text-5xl">{title}</h2>
      {intro && <p className="max-w-lg">{intro}</p>}
    </div>
  );
}

export const accentBg = {
  sun: "bg-sun",
  coral: "bg-coral",
  mint: "bg-mint",
  sky: "bg-sky",
} as const;
