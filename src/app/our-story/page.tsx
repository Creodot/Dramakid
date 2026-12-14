import Image from "next/image";
import { PageHero } from "@/components/sections";
import { ButtonLink, QuoteMark, SectionHeading, cardNumber } from "@/components/ui";
import { images, site, skills, stats } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Story",
  description:
    "Founded in 1985 by actress Helen O'Grady, Drama Kids is the nation's largest after-school drama program, helping 50,000+ kids build confidence through drama.",
  path: "/our-story",
});

const timeline = [
  {
    year: "1985",
    title: "An actress with an idea",
    text: "Helen O'Grady, an Australian television actress, founds a drama program to grow children's speaking, acting and social skills.",
    color: "bg-sun",
  },
  {
    year: "1989",
    title: "Going international",
    text: "The program launches internationally as The Helen O'Grady Children's Drama Academy.",
    color: "bg-coral",
  },
  {
    year: "Today",
    title: "1,500+ locations",
    text: "Drama Kids International is the exclusive U.S. provider, part of a network across six regions worldwide.",
    color: "bg-mint",
  },
];

const skillColors = ["bg-sky", "bg-coral", "bg-mint", "bg-lilac", "bg-sun", "bg-coral"];

export default function OurStory() {
  return (
    <>
      <PageHero
        tone="yellow"
        eyebrow="Our story"
        title={site.tagline}
        intro="For four decades we have used drama to help kids find their voice, on stage and everywhere else."
        image={images.story}
        crumbs={[{ name: "Our Story", path: "/our-story" }]}
      />

      {/* Founder: quote and copy beside a photo, stats underneath */}
      <section className="container-x section-pad">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-8">
            <p className="label">Where it began</p>
            <QuoteMark className="h-8 w-10 text-sun" />
            <h2 className="text-3xl leading-tight md:text-[44px]">
              One actress believed drama could help every child speak up, think creatively and get along with others.
            </h2>
            <p className="max-w-lg">
              From Helen O&apos;Grady&apos;s first classes to the nation&apos;s largest after-school drama program,
              Drama Kids is now taught across the U.S., Australia, New Zealand, South Africa, Southeast Asia and Europe.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden angled-card">
            <Image
              src={images.laughing}
              alt="Drama Kids students laughing together in class"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-1 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-2 angled-card bg-white p-3 sm:p-8">
              <dd className="stat text-4xl text-navy md:text-5xl">{s.value}</dd>
              <dt className="order-first text-xs uppercase tracking-wider">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Timeline: three coloured year cards */}
      <section className="container-x section-pad !pt-0">
        <SectionHeading label="Timeline" title="Four decades on stage" />
        <ol className="mt-14 grid gap-1 md:grid-cols-3">
          {timeline.map((t) => (
            <li
              key={t.year}
              className={`flex min-h-[22rem] flex-col justify-between gap-10 angled-card p-6 lg:p-10 ${t.color}`}
            >
              <span className="text-6xl font-semibold tracking-[-0.05em] text-navy lg:text-7xl">{t.year}</span>
              <div>
                <h3 className="text-xl">{t.title}</h3>
                <p className="mt-2 text-navy/80">{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Skills: six numbered cards */}
      <section className="panel-inset">
        <div className="angled-panel bg-sun/25 px-5 py-24 md:py-40">
          <div className="mx-auto flex max-w-[80rem] flex-col gap-14">
            <SectionHeading label="What kids gain" title="What every Drama Kid takes home" />
            <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((s, i) => (
                <li key={s.title} className="flex flex-col gap-10 angled-card bg-white p-3 sm:p-8">
                  <span
                    className={`grid size-12 place-items-center angled-icon text-sm font-bold text-navy ${skillColors[i]}`}
                  >
                    {cardNumber(i)}
                  </span>
                  <div>
                    <h3 className="text-xl">{s.title}</h3>
                    <p className="mt-2 text-sm">{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Franchise call to action */}
      <section className="container-x section-pad">
        <div className="relative overflow-hidden angled-panel bg-navy">
          <Image src={images.teaching} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/10" />
          <div className="relative flex flex-col items-start gap-6 px-6 py-20 md:px-14 md:py-28">
            <p className="label !text-cream/70">Join us</p>
            <h2 className="max-w-2xl text-4xl text-cream md:text-6xl">Bring Drama Kids to your community</h2>
            <p className="max-w-lg text-cream/85">
              Drama Kids franchises are available across the U.S. Share the program that has helped tens of thousands of
              kids find their voice.
            </p>
            <ButtonLink href={site.franchiseUrl} variant="sun">
              Franchises available
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
