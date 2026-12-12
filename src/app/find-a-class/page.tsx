import type { Metadata } from "next";
import { PageHero, PhotoCard } from "@/components/sections";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { ageGroups, classFormats, images } from "@/lib/content";

export const metadata: Metadata = {
  title: "Find a Class",
  description: "Find Drama Kids drama and acting classes near you, in schools and community centers.",
};

// The location directory is still served by the current site's map plugin.
// Swap this for an in-app locator once the location data is exported.
const LOCATOR_URL = "https://dramakids.com/find-locations/";

export default function FindAClass() {
  return (
    <>
      <PageHero
        eyebrow="#1 drama & theatre school"
        title="Find a class near you"
        intro="Markers show approximate service areas. Visit your local Drama Kids for class times and locations."
        image={images.laughing}
      >
        <ButtonLink href={LOCATOR_URL} variant="cream">
          Open the location map
        </ButtonLink>
      </PageHero>

      <section className="container-x section-pad">
        <SectionHeading label="Step 1" title="Start with your child's age" />
        <ul className="mt-14 grid grid-cols-2 gap-1 lg:grid-cols-4">
          {ageGroups.map((a) => (
            <li key={a.ages} className={`flex aspect-square flex-col justify-between rounded-2xl p-7 ${a.color}`}>
              <span className="label">{a.program}</span>
              <span>
                <span className="block text-5xl font-semibold tracking-[-0.8px] text-navy md:text-6xl">{a.ages}</span>
                <span className="text-navy">{a.label}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x section-pad !pt-0">
        <SectionHeading label="Step 2" title="Choose where your child learns" />
        <div className="mt-14 grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
          {classFormats.map((f, i) => (
            <PhotoCard key={f.title} image={f.image} sizes="(min-width: 1024px) 25vw, 50vw" index={i} className="aspect-[3/4]">
              <div className="relative p-6">
                <h3 className="text-xl text-cream">{f.title}</h3>
                <p className="mt-2 text-sm text-cream/85">{f.text}</p>
              </div>
            </PhotoCard>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="font-semibold text-navy">No class at your school yet?</p>
          <ButtonLink href="/contact">Request a class</ButtonLink>
        </div>
      </section>
    </>
  );
}
