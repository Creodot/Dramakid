import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  /** navy: dark pill with a sun icon disc. cream: light pill with a navy disc. sun: yellow pill. */
  variant?: "navy" | "cream" | "sun";
  className?: string;
};

const variants = {
  navy: { pill: "bg-navy text-cream", disc: "bg-sun text-navy" },
  cream: { pill: "bg-cream text-navy", disc: "bg-navy text-sun" },
  sun: { pill: "bg-sun text-navy", disc: "bg-navy text-sun" },
};

/** Pill button with the icon disc on the left, as in the reference design. */
export function ButtonLink({ href, children, variant = "navy", className = "" }: ButtonProps) {
  const v = variants[variant];
  return (
    <Link
      href={href}
      {...externalLinkProps(href)}
      className={`group inline-flex h-14 w-fit items-center gap-3 rounded-full py-1 pl-1 pr-5 text-[13px] font-semibold tracking-[0.02em] transition-transform duration-300 hover:-translate-y-0.5 ${v.pill} ${className}`}
    >
      <span className={`grid size-12 place-items-center rounded-full ${v.disc}`}>
        <MaskIcon className="size-5" />
      </span>
      {children}
      <ArrowIcon className="size-3.5 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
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

/** Theatre-mask glyph used as the brand mark inside buttons. */
export function MaskIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M4 4.5c2.6-1 5.4-1.3 8-.6v7.2c0 3.6-1.8 6.4-4.6 7.4C4.9 17.6 3.6 15 3.6 12V5.2c0-.3.1-.6.4-.7Zm2.2 5.3a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Zm3.6 0a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Zm-4.3 2.4c.7 1.3 2.6 1.6 3.9.6l-.5-.6c-.9.6-2.1.5-2.7-.4l-.7.4Z" />
      <path d="M13.4 6.3c2.2-.5 4.6-.2 6.6.6.3.1.4.4.4.7V14c0 3-1.3 5.6-3.8 6.5-1.6-.6-2.8-1.8-3.4-3.4.9-1.6 1.4-3.5 1.4-5.6V6.4l-1.2-.1Zm2.3 5.1a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Zm3.4 0a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Zm-3.6 3.9c.8-1 2.6-1 3.4 0l.6-.5c-1.1-1.4-3.5-1.4-4.6 0l.6.5Z" opacity=".55" />
    </svg>
  );
}

export function StarIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" />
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
