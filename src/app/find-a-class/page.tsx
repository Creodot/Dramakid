import { AgeGroupGrid, ClassFormatGrid, PageHero } from "@/components/sections";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { images } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Find Drama Classes Near You",
  description:
    "Find Drama Kids drama and acting classes near you. After-school classes for ages 4–18 at your child's school or a community location nearby.",
  path: "/find-a-class",
});

// The location directory is still served by the current site's map plugin.
// Swap this for an in-app locator once the location data is exported.
const LOCATOR_URL = "https://dramakids.com/find-locations/";

export default function FindAClass() {
  return (
    <>
      <PageHero
        tone="mint"
        eyebrow="#1 drama & theatre school"
        title={<> Find a class <br /><span className="text-sun">near you</span></>}
        intro="Drama Kids runs in schools and communities across the U.S. Open the location map to find your local Drama Kids, class times and locations."
        image={images.laughing}
        crumbs={[{ name: "Find a Class", path: "/find-a-class" }]}
      >
        <ButtonLink href={LOCATOR_URL} variant="cream">
          Open the location map
        </ButtonLink>
      </PageHero>

      <section className="container-x section-pad">
        <SectionHeading label="Step 1" title="Start with your child's age" />
        <AgeGroupGrid className="mt-14" />
      </section>

      <section className="container-x section-pad !pt-0">
        <SectionHeading label="Step 2" title="Choose where your child learns" />
        <ClassFormatGrid />
        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="font-semibold text-navy">No class at your school yet?</p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href={LOCATOR_URL}>Open the location map</ButtonLink>
            <ButtonLink href="/contact" variant="sun">
              Request a class
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
