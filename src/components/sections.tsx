import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Program, Testimonial } from "@/lib/content";
import { ArrowIcon, Badge, QuoteMark, accentBg, cardNumber } from "./ui";

/** Inner-page hero: the same full-bleed photo frame as the home hero, shorter. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image: string;
  children?: ReactNode;
}) {
  return (
    <section className="p-1">
      <div className="relative flex min-h-[36rem] items-end overflow-hidden rounded-3xl bg-navy md:min-h-[40rem]">
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/35 to-navy/30" />
        <div className="reveal relative flex w-full flex-col gap-5 px-5 pb-12 pt-36 md:px-10 md:pb-14">
          <Badge>{eyebrow}</Badge>
          <h1 className="max-w-4xl text-5xl text-cream md:text-[72px]">{title}</h1>
          {intro && <p className="max-w-xl text-cream/85 md:text-lg">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

/** Tall photo card with a number chip, title and line of copy over the image. */
export function ProgramCard({ program, index, className = "" }: { program: Program; index: number; className?: string }) {
  return (
    <Link
      href={`/programs/${program.slug}`}
      className={`group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl bg-navy ${className}`}
    >
      <PhotoCardBackdrop
        image={program.image}
        sizes="(min-width: 1024px) 420px, 80vw"
        index={index}
        imageClassName="transition-transform duration-700 group-hover:scale-105"
      />
      <span className={`absolute right-5 top-5 rounded-full px-2.5 py-0.5 text-xs font-semibold text-navy ${accentBg[program.accent]}`}>
        {program.ages}
      </span>
      <div className="relative flex items-end justify-between gap-4 p-6">
        <div>
          <h3 className="text-xl text-cream">{program.name}</h3>
          <p className="mt-2 max-w-xs text-sm text-cream/85">{program.summary}</p>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-cream text-navy opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowIcon className="size-4 -rotate-45" />
        </span>
      </div>
    </Link>
  );
}

/** Photo card with a number chip; children sit at the bottom over the gradient. */
export function PhotoCard({
  image,
  sizes,
  index,
  className,
  children,
}: {
  image: string;
  sizes: string;
  index: number;
  className: string;
  children: ReactNode;
}) {
  return (
    <article className={`relative flex flex-col justify-end overflow-hidden rounded-2xl ${className}`}>
      <PhotoCardBackdrop image={image} sizes={sizes} index={index} />
      {children}
    </article>
  );
}

function PhotoCardBackdrop({
  image,
  sizes,
  index,
  imageClassName = "",
}: {
  image: string;
  sizes: string;
  index: number;
  imageClassName?: string;
}) {
  return (
    <>
      <Image src={image} alt="" fill sizes={sizes} className={`object-cover ${imageClassName}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      <span className="absolute left-5 top-5 rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-navy">
        {cardNumber(index)}
      </span>
    </>
  );
}

/** Centred uppercase label over a large one-paragraph statement, with an optional note below. */
export function Statement({ label, note, children }: { label: string; note?: ReactNode; children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-[41rem] flex-col items-center gap-6 text-center">
      <p className="label">{label}</p>
      <p className="text-2xl font-semibold leading-tight tracking-[-0.8px] text-navy md:text-[32px]">{children}</p>
      {note && <p>{note}</p>}
    </div>
  );
}

type TimelineStep = { time: string; title?: string; text: string };

const timelineDots = ["bg-coral", "bg-mint"];

/** Wide photo with a white timeline bar overlaid along its bottom edge. */
export function PhotoTimeline({
  image,
  alt,
  steps,
  frameClassName,
  listClassName,
}: {
  image: string;
  alt: string;
  steps: TimelineStep[];
  /** Min-height of the photo frame. */
  frameClassName: string;
  /** Grid columns of the timeline bar. */
  listClassName: string;
}) {
  return (
    <div className="mt-14 px-1">
      <div className={`relative flex items-end overflow-hidden rounded-3xl p-4 md:p-8 ${frameClassName}`}>
        <Image src={image} alt={alt} fill sizes="100vw" className="object-cover" />
        <ol className={`relative grid w-full gap-6 rounded-2xl bg-white p-6 md:p-8 ${listClassName}`}>
          {steps.map((step, i) => (
            <li key={step.time} className="flex flex-col gap-2">
              <span className="flex items-center gap-2">
                <span className={`size-2 rounded-full ${timelineDots[i % 2]}`} />
                <span className="rounded-full bg-[#7c7c7c2e] px-2 py-0.5 text-xs font-semibold text-navy">{step.time}</span>
              </span>
              {step.title && <h3 className="text-base">{step.title}</h3>}
              <p className="text-sm">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** White quote card with the author's initial; pinAuthor pushes the author line to the card's bottom. */
export function TestimonialCard({
  testimonial,
  pinAuthor = false,
  className = "",
}: {
  testimonial: Testimonial;
  pinAuthor?: boolean;
  className?: string;
}) {
  return (
    <li className={`flex flex-col gap-6 rounded-2xl bg-white p-8 ${className}`}>
      <QuoteMark className="h-6 w-8 text-navy/10" />
      <blockquote className="font-medium text-navy">&ldquo;{testimonial.quote}&rdquo;</blockquote>
      <p className={`flex items-center gap-3 ${pinAuthor ? "mt-auto" : ""}`}>
        <span className="grid size-10 place-items-center rounded-full bg-sun text-sm font-semibold text-navy">
          {testimonial.name.charAt(0)}
        </span>
        <span>
          <span className="label block">{testimonial.name}</span>
          <span className="text-sm">{testimonial.role}</span>
        </span>
      </p>
    </li>
  );
}
