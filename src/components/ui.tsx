import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  /** Pill colour; the icon disc is always dark so the yellow sun stands out. */
  variant?: "navy" | "cream" | "sun";
  className?: string;
};

const variants = {
  navy: { pill: "bg-navy text-cream", disc: "bg-white/10" },
  cream: { pill: "bg-cream text-navy", disc: "bg-navy" },
  sun: { pill: "bg-sun text-navy", disc: "bg-navy" },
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
        <SunIcon className="size-6" />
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

/** The yellow sun from the Drama Kids logo, used inside buttons. */
function SunIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="136 108 472 500" className={className} aria-hidden="true" fill="#FFC316" stroke="#FFC316" strokeWidth={6} strokeLinejoin="round">
      <ellipse cx="373" cy="362" rx="113" ry="116" />
      <path d="M302 162 Q301 152 310 160 L366 225 Q370 231 362 233 L317 249 Q310 251 310 243Z M380 229 L431 121 Q435 112 436 124 L445 237 Q446 245 438 244 L386 238 Q377 237 380 229Z M453 251 L555 185 Q566 179 560 190 L493 276 Q489 282 483 277 L453 260 Q446 256 453 251Z M493 297 L594 282 Q605 281 596 289 L508 351 Q501 356 499 349 L488 305 Q486 299 493 297Z M504 371 Q505 364 512 369 L592 428 Q601 437 589 436 L496 425 Q488 424 490 417Z M472 438 Q478 432 482 440 L540 534 Q545 545 534 539 L439 489 Q432 485 438 479Z M379 498 Q376 490 385 490 L426 485 Q434 484 434 493 L420 594 Q418 605 414 594Z M317 484 Q319 478 326 481 L363 497 Q370 500 365 507 L298 579 Q290 587 293 575Z M251 418 Q256 412 261 419 L285 452 Q290 458 283 462 L157 509 Q146 513 154 504Z M148 351 L247 323 Q255 321 254 330 L249 381 Q248 389 240 386 L148 358 Q139 355 148 351Z M182 201 Q175 191 186 195 L286 250 Q293 253 288 259 L265 292 Q261 298 255 292Z" />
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
