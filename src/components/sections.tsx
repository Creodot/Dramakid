import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { type Faq, type Program, type Testimonial, ageGroups, classFormats } from "@/lib/content";
import { type Crumb, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { ArrowIcon, QuoteMark, SectionHeading, accentBg, cardNumber } from "./ui";

/** Campaign poster with a framed page photo. */
export function PageHero({
  tone = "sky",
  eyebrow,
  title,
  intro,
  image,
  crumbs,
  children,
}: {
  tone?: "sky" | "coral" | "mint" | "lilac" | "yellow";
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image: string;
  /** Trail after Home to this page; also emitted as BreadcrumbList structured data. */
  crumbs?: Crumb[];
  children?: ReactNode;
}) {
  const trail = crumbs && [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className={`poster angled-panel poster-${tone}`}>
      {trail && <JsonLd data={breadcrumbJsonLd(trail)} />}
      <div className="poster-grid">
        <div className="poster-copy">
          {trail && (
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-[13px] text-navy">
                {trail.map((c, i) => (
                  <li key={c.path} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden="true">/</span>}
                    {i === trail.length - 1 ? (
                      <span aria-current="page" className="font-bold">
                        {c.name}
                      </span>
                    ) : (
                      <Link href={c.path} className="transition-colors hover:underline">
                        {c.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <p className="label">{eyebrow}</p>
          <h1 className="speech">{title}</h1>
          {intro && <p className="max-w-lg font-semibold md:text-lg">{intro}</p>}
          {children}
        </div>
        <div className="film">
          <div className="relative size-full overflow-hidden">
            <Image src={image} alt="" fill preload sizes="(min-width: 900px) 50vw, 100vw" className="object-cover" />
          </div>
          <svg aria-hidden="true" viewBox="0 0 90 75" className="absolute -right-[4%] -top-[16%] w-[13%]">
            <path fill="#11111a" d="M5 48 16 3 26 6 13 49ZM25 50 61 10 69 18 31 56ZM40 62 84 47 87 58 42 70Z" />
          </svg>
        </div>
      </div>
    </section>
  );
}

/** Two-column FAQ: heading on the left, expandable questions on the right; also emitted as FAQPage data. */
export function FaqSection({ faqs, title = "Questions parents ask" }: { faqs: Faq[]; title?: ReactNode }) {
  return (
    <section className="container-x section-pad !pt-0">
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="grid gap-12 lg:grid-cols-4">
        <div className="lg:col-span-1 lg:pr-6">
          <SectionHeading label="FAQ" title={title} align="left" />
        </div>
        <div className="flex flex-col gap-1 lg:col-span-3">
          {faqs.map((f) => (
            <details key={f.question} className="group angled-card bg-white px-6 py-5 md:px-8">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                <h3 className="text-base md:text-lg">{f.question}</h3>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cream text-navy transition-transform duration-300 group-open:rotate-45">
                  <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
                    <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 max-w-2xl pr-12">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Coloured square per age group, each linking to its program. */
export function AgeGroupGrid({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-1 lg:grid-cols-4 ${className}`}>
      {ageGroups.map((a) => (
        <li key={a.ages}>
          <Link
            href={`/programs/${a.slug}`}
            className={`group flex aspect-square flex-col justify-between angled-card p-6 md:p-7 ${a.color}`}
          >
            <span className="flex items-center justify-between">
              <span className="label">{a.program}</span>
              <span className="grid size-9 place-items-center rounded-full bg-white/60 text-navy transition-transform duration-300 group-hover:-rotate-45">
                <ArrowIcon className="size-3.5" />
              </span>
            </span>
            <span>
              <span className="block text-4xl font-semibold tracking-[-0.8px] text-navy sm:text-5xl md:text-6xl">
                {a.ages}
              </span>
              <span className="text-navy">{a.label}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Photo card per class format (in-school, community, ...). */
export function ClassFormatGrid() {
  return (
    <div className="mt-14 grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
      {classFormats.map((f, i) => (
        <PhotoCard
          key={f.title}
          image={f.image}
          sizes="(min-width: 1024px) 25vw, 50vw"
          index={i}
          className="aspect-[3/4]"
        >
          <div className="relative p-6">
            <h3 className="text-xl text-cream">{f.title}</h3>
            <p className="mt-2 text-sm text-cream/85">{f.text}</p>
          </div>
        </PhotoCard>
      ))}
    </div>
  );
}

/** Tall photo card with a number chip, title and line of copy over the image. */
export function ProgramCard({
  program,
  index,
  className = "",
}: {
  program: Program;
  index: number;
  className?: string;
}) {
  return (
    <Link
      href={`/programs/${program.slug}`}
      className={`group relative flex aspect-[3/4] flex-col justify-end overflow-hidden angled-card bg-navy ${className}`}
    >
      <PhotoCardBackdrop
        image={program.image}
        sizes="(min-width: 1024px) 420px, 80vw"
        index={index}
        imageClassName="transition-transform duration-700 group-hover:scale-105"
      />
      <span
        className={`absolute right-5 top-5 rounded-full px-2.5 py-0.5 text-xs font-semibold text-navy ${accentBg[program.accent]}`}
      >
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
    <article className={`relative flex flex-col justify-end overflow-hidden angled-card ${className}`}>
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

type TimelineStep = { time: string; title: string; text: string };

export function PhotoTimeline({ image, steps }: { image: string; steps: TimelineStep[] }) {
  return (
    <section id="class-schedule" className="container-x section-pad scroll-mt-6">
      <div className="angled-panel poster-lilac grid items-center gap-12 bg-lilac px-5 py-12 sm:px-12 lg:grid-cols-2 lg:gap-20 lg:p-16">
        <div className="flex flex-col items-center gap-7">
          <h2 className="speech text-[clamp(2.5rem,10vw,5rem)] lg:text-[5.5vw] xl:text-[4.75rem]">
            60 minutes <br /><span className="text-sun">at Drama Kids</span>
          </h2>
          <div className="film w-[94%] !aspect-[1.65] !rotate-3">
            <div className="relative size-full">
              <Image src={image} alt="A Drama Kids teacher leading a class" fill sizes="(min-width: 1024px) 490px, 85vw" className="object-cover" />
            </div>
          </div>
        </div>
        <ol className="class-steps">
          {steps.map((step) => (
            <li key={step.time}>
              <span className="font-bold text-[#782138]">{step.time}</span>
              <div>
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="mt-1 text-sm">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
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
    <li className={`flex flex-col gap-6 angled-card bg-white p-8 ${className}`}>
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
