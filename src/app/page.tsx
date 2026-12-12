import Image from "next/image";
import { HeroCard } from "@/components/HeroCard";
import { PhotoTimeline, ProgramCard, Statement, TestimonialCard } from "@/components/sections";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { Badge, ButtonLink, SectionHeading, StarIcon } from "@/components/ui";
import { classTimeline, features, images, programs, skillCards, testimonials } from "@/lib/content";

const leftStats = [
  { value: "50k+", label: ["Students", "on stage"] },
  { value: "1985", label: ["Year we", "began"] },
];
const rightStats = [
  { value: "1,500+", label: ["Locations", "worldwide"] },
  { value: "4–18", label: ["Ages we", "teach"] },
];

const featureColors = ["bg-sky", "bg-coral", "bg-mint", "bg-lilac"];

export default function Home() {
  return (
    <>
      {/* Hero: full-bleed photo, headline bottom-left, social proof centre, card bottom-right */}
      <section className="p-1">
        <div className="relative h-[calc(100svh-8px)] min-h-[44rem] overflow-hidden rounded-3xl bg-navy">
          <Image src={images.hero} alt="Drama Kids students in a circle game" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />

          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-8 px-5 pb-8 md:px-10 md:pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="reveal flex flex-col gap-5">
              <Badge>Now enrolling · Ages 4 to 18</Badge>
              <h1 className="text-[44px] text-cream sm:text-[64px] md:text-[88px]">
                The difference
                <br />
                is <span className="text-sun">dramatic.</span>
              </h1>
              <ButtonLink href="/find-a-class" variant="cream">
                Find a Class
              </ButtonLink>
            </div>

            <div className="reveal hidden flex-col items-center gap-2 xl:flex" style={{ animationDelay: "120ms" }}>
              <div className="flex -space-x-3">
                {[images.smiling, images.heroSide, images.line].map((src) => (
                  <span key={src} className="relative size-12 overflow-hidden rounded-full ring-2 ring-white">
                    <Image src={src} alt="" fill sizes="48px" className="object-cover" />
                  </span>
                ))}
                <span className="grid size-12 place-items-center rounded-full bg-cream text-xs font-semibold text-navy ring-2 ring-white">
                  50k+
                </span>
              </div>
              <p className="text-sm text-cream">Join any time in the school year</p>
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-cream">
                <StarIcon className="size-3.5 text-sun" /> Nation&apos;s largest after-school drama program
              </p>
            </div>

            <div className="reveal hidden sm:block" style={{ animationDelay: "200ms" }}>
              <HeroCard
                slides={[
                  { tag: "Take 2", title: "Everyone gets a part on stage", meta: "Add-on performance class", image: images.take2b, href: "/programs/take-2" },
                  { tag: "Camps", title: "When school is out, drama is in!", meta: "Summer & holidays", image: images.take2a, href: "/camps" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* About: centred statement, stats either side of two photos */}
      <section className="container-x section-pad">
        <Statement label="Our story">
          Drama Kids began in 1985 with Helen O&apos;Grady, a television actress who believed drama could help every
          child speak up, think creatively and get along with others.
        </Statement>

        <div className="mt-20 grid grid-cols-2 gap-y-10 md:grid-cols-4">
          <StatColumn stats={leftStats} align="right" className="order-2 md:order-1" />
          <div className="relative order-1 col-span-1 aspect-[4/5] overflow-hidden rounded-2xl md:order-2 md:mx-2">
            <Image src={images.laughing} alt="Students laughing together" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
          </div>
          <div className="relative order-1 col-span-1 aspect-[4/5] overflow-hidden rounded-2xl md:order-3 md:mx-2">
            <Image src={images.story} alt="A Drama Kids class" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
          </div>
          <StatColumn stats={rightStats} align="left" className="order-3 md:order-4" />
        </div>
      </section>

      {/* Programs: heading + horizontally scrolling photo cards */}
      <section className="section-pad !pt-0">
        <div className="container-x">
          <SectionHeading label="Programs" title={<>Our drama<br />programs</>} />
        </div>
        <div className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-1 overflow-x-auto px-1">
          {programs.map((p, i) => (
            <ProgramCard key={p.slug} program={p} index={i} className="w-[80vw] shrink-0 snap-start sm:w-[24rem] lg:w-[26.5rem]" />
          ))}
        </div>
        <div className="container-x mt-10 flex justify-center">
          <ButtonLink href="/programs">All programs</ButtonLink>
        </div>
      </section>

      {/* Philosophy: oversized two-line title with an inline portrait, four columns below */}
      <section className="container-x section-pad !pt-0">
        <h2 className="text-[17vw] leading-[0.9] tracking-[-0.05em] md:text-[150px]">
          <span className="block">the drama</span>
          <span className="flex items-center justify-end gap-3">
            Ki
            <span className="relative inline-block size-[0.7em] overflow-hidden rounded-full align-middle ring-4 ring-cream">
              <Image src={images.heroSide} alt="" fill sizes="120px" className="object-cover" />
            </span>
            ds way
          </span>
        </h2>
        <div className="mt-16 grid gap-x-0 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {skillCards.map((s, i) => (
            <article key={s.title} className="flex flex-col gap-5 sm:px-2">
              <div className={`relative overflow-hidden rounded-2xl ${i % 2 === 0 ? "aspect-[4/5]" : "aspect-[4/3] lg:mt-auto"}`}>
                <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </div>
              <div className="px-1">
                <h3 className="text-xl">{s.title}</h3>
                <p className="mt-2 text-sm">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Features: soft yellow panel, copy left, photo centre, icon list right */}
      <section className="px-1">
        <div className="rounded-3xl bg-sun/25 px-5 py-24 md:py-[12.5rem]">
          <div className="mx-auto grid max-w-[80rem] items-center gap-12 lg:grid-cols-4">
            <div className="flex flex-col gap-6">
              <h2 className="text-4xl md:text-5xl">
                Kids learn
                <br />
                by doing.
              </h2>
              <p className="text-sm">
                Every class is one hour, once a week, after school. Each one mixes 4–6 activities so kids speak, move,
                imagine and perform every single week.
              </p>
              <ButtonLink href="/programs">How classes work</ButtonLink>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-span-2 lg:mx-auto lg:w-[26rem]">
              <Image src={images.circle} alt="Students sitting in a circle during class" fill sizes="(min-width: 1024px) 26rem, 100vw" className="object-cover" />
            </div>
            <ul className="flex flex-col gap-8">
              {features.map((f, i) => (
                <li key={f.title} className="flex gap-4">
                  <span className={`grid size-12 shrink-0 place-items-center rounded-lg text-navy ${featureColors[i]}`}>
                    <span className="text-lg font-bold">{f.glyph}</span>
                  </span>
                  <div>
                    <h3 className="text-base">{f.title}</h3>
                    <p className="mt-1 text-sm">{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* A class at Drama Kids: heading, wide photo, timeline bar overlaid at the bottom */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading title="An hour at Drama Kids" intro="A steady, playful routine helps kids feel safe to try something new. Here is how a typical class goes." />
        </div>
        <PhotoTimeline
          image={images.teaching}
          alt="A Drama Kids teacher leading a class"
          steps={classTimeline}
          frameClassName="min-h-[40rem] md:min-h-[50rem]"
          listClassName="grid-cols-2 md:grid-cols-3 xl:grid-cols-6"
        />
      </section>

      {/* Testimonials: big centred quote, then cards in the middle two columns */}
      <section className="container-x section-pad !pt-0">
        <p className="label mb-10 text-center">Family stories</p>
        <TestimonialSlider />
        <ul className="mx-auto mt-20 grid max-w-[40rem] gap-1 sm:grid-cols-2">
          {testimonials.slice(4).map((t) => (
            <TestimonialCard key={t.name} testimonial={t} className="odd:sm:translate-y-0 even:sm:translate-y-16" />
          ))}
        </ul>
        <div className="mt-28 flex justify-center">
          <ButtonLink href="/testimonials" variant="sun">
            More family stories
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

function StatColumn({
  stats,
  align,
  className = "",
}: {
  stats: { value: string; label: string[] }[];
  align: "left" | "right";
  className?: string;
}) {
  return (
    <dl className={`flex flex-col justify-between gap-8 px-2 py-2 md:px-4 ${align === "right" ? "md:items-end md:text-right" : ""} ${className}`}>
      {stats.map((s) => (
        <div key={s.value} className="flex flex-col gap-1 md:flex-row md:items-center md:gap-3">
          <dt className="order-2 text-xs leading-tight">
            {s.label[0]}
            <br />
            {s.label[1]}
          </dt>
          <dd className="text-3xl font-semibold tracking-[-0.8px] text-navy md:text-4xl xl:text-5xl">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
