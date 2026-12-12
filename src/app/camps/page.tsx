import type { Metadata } from "next";
import { PageHero, PhotoCard, Statement } from "@/components/sections";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { camps, images } from "@/lib/content";

export const metadata: Metadata = {
  title: "Camps & Events",
  description: "Summer and holiday drama and acting camps. One- and two-week camps, half-day or full-day.",
};

const details = [
  { label: "Length", value: "1 or 2 weeks" },
  { label: "Schedule", value: "Half or full day" },
  { label: "When", value: "Summer & holidays" },
];

export default function Camps() {
  return (
    <>
      <PageHero
        eyebrow="Camps & events"
        title={
          <>
            When school is out,
            <br />
            <span className="text-sun">drama is in!</span>
          </>
        }
        intro="Summer and holiday drama and acting camps that keep kids creating, performing and making friends."
        image={images.take2a}
      />

      <section className="container-x section-pad">
        <Statement label="Camp at a glance">
          One- and two-week camps for acting and the performing arts, on half-day and full-day schedules.
        </Statement>
        <dl className="mt-16 grid gap-1 md:grid-cols-3">
          {details.map((d) => (
            <div key={d.label} className="flex flex-col gap-1 rounded-2xl bg-white p-8 text-center">
              <dt className="text-xs uppercase tracking-wider">{d.label}</dt>
              <dd className="text-3xl font-semibold tracking-[-0.8px] text-navy">{d.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-x section-pad !pt-0">
        <SectionHeading label="Two ways to camp" title="Choose your camp" intro="Dates and availability vary by location." />
        <div className="mt-14 grid gap-1 md:grid-cols-2">
          {camps.map((c, i) => (
            <PhotoCard
              key={c.name}
              image={c.image}
              sizes="(min-width: 768px) 50vw, 100vw"
              index={i}
              className="aspect-[4/5] md:aspect-[5/6]"
            >
              <div className="relative p-8">
                <h2 className="text-3xl text-cream">{c.name}</h2>
                <p className="mt-2 max-w-sm text-cream/85">{c.text}</p>
              </div>
            </PhotoCard>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <ButtonLink href="/find-a-class">Find camps near you</ButtonLink>
        </div>
      </section>
    </>
  );
}
