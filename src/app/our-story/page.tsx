import type { Metadata } from "next";
import { PageHero, PhotoTimeline, Statement } from "@/components/sections";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { images, site, skills, stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Founded in 1985 by Helen O'Grady, Drama Kids has helped more than 50,000 students build confidence through drama.",
};

const timeline = [
  { time: "1985", text: "Helen O'Grady, an Australian television actress, founds a drama program to grow children's speaking, acting and social skills." },
  { time: "1989", text: "The program launches internationally as The Helen O'Grady Children's Drama Academy." },
  { time: "Today", text: "Drama Kids International is the exclusive U.S. provider, with 1,500+ locations across six regions worldwide." },
];

const featureColors = ["bg-sky", "bg-coral", "bg-mint", "bg-lilac", "bg-sun", "bg-coral"];

export default function OurStory() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title={site.tagline}
        intro="For four decades we have used drama to help kids find their voice, on stage and everywhere else."
        image={images.story}
      />

      <section className="container-x section-pad">
        <Statement label="Where it began">
          From one actress&apos;s idea to the nation&apos;s largest after-school drama program, taught across the
          U.S., Australia, New Zealand, South Africa, Southeast Asia and Europe.
        </Statement>
        <dl className="mt-20 grid grid-cols-2 gap-1 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1 rounded-2xl bg-white p-8">
              <dd className="text-5xl font-semibold tracking-[-0.8px] text-navy">{s.value}</dd>
              <dt className="order-first text-xs uppercase tracking-wider">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="section-pad !pt-0">
        <div className="container-x">
          <SectionHeading label="Timeline" title="Four decades on stage" />
        </div>
        <PhotoTimeline
          image={images.highFive}
          alt="Students giving a high five"
          steps={timeline}
          frameClassName="min-h-[36rem]"
          listClassName="md:grid-cols-3"
        />
      </section>

      <section className="px-1">
        <div className="rounded-3xl bg-sun/25 px-5 py-24 md:py-40">
          <div className="mx-auto flex max-w-[80rem] flex-col gap-14">
            <SectionHeading label="What kids gain" title="What every Drama Kid takes home" />
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className={`size-12 shrink-0 rounded-lg ${featureColors[i]}`} />
                  <div>
                    <h3 className="text-base">{s.title}</h3>
                    <p className="mt-1 text-sm">{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex justify-center">
              <ButtonLink href={site.franchiseUrl}>Franchises available</ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <div className="section-pad !pb-0" />
    </>
  );
}
