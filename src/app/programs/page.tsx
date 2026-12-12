import type { Metadata } from "next";
import { PageHero, PhotoTimeline, ProgramCard } from "@/components/sections";
import { SectionHeading } from "@/components/ui";
import { classTimeline, images, programs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Programs",
  description: "Drama and acting programs for ages 4–18: KinderKids, Lower Primary, Upper Primary, Composite, Acting Academy and Take 2.",
};

export default function Programs() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="The Drama Kids difference"
        intro="Positive encouragement and unique drama activities that meet every child where they are. Programs for ages 4–18."
        image={images.line}
      />

      <section className="container-x section-pad">
        <SectionHeading
          label="Our programs"
          title="Pick the stage that fits your child"
          intro="Classes run in schools and community centers. Some programs may not be offered at every location."
        />
        <div className="mt-14 grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => (
            <ProgramCard key={p.slug} program={p} index={i} />
          ))}
        </div>
      </section>

      <section className="section-pad !pt-0">
        <div className="container-x">
          <SectionHeading
            label="Our secret sauce"
            title="One hour, once a week"
            intro="New lessons every week, and families can enroll any time during the school year."
          />
        </div>
        <PhotoTimeline
          image={images.circle}
          alt="Students sitting in a circle"
          steps={classTimeline}
          frameClassName="min-h-[40rem]"
          listClassName="grid-cols-2 md:grid-cols-3 xl:grid-cols-6"
        />
      </section>
    </>
  );
}
