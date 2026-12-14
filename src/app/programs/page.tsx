import { AgeGroupGrid, ClassFormatGrid, FaqSection, PageHero, ProgramCard } from "@/components/sections";
import { SectionHeading } from "@/components/ui";
import { images, programFaqs, programs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Drama & Acting Programs for Kids",
  description:
    "Drama and acting classes for ages 4–18: KinderKids, Lower Primary, Upper Primary, Composite, Acting Academy and Take 2. One hour a week, in schools and communities.",
  path: "/programs",
});

export default function Programs() {
  return (
    <>
      <PageHero
        eyebrow="Programs · Ages 4 to 18"
        title={<> The Drama Kids <br /><span className="text-sun">difference</span></>}
        intro="Positive encouragement and unique drama activities that meet every child where they are."
        image={images.line}
        crumbs={[{ name: "Programs", path: "/programs" }]}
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

      {/* Age guide: each tile jumps to its program */}
      <section className="panel-inset">
        <div className="angled-panel bg-sun/25 px-5 py-24 md:py-32">
          <div className="mx-auto flex max-w-[80rem] flex-col gap-14">
            <SectionHeading label="Age guide" title="Not sure where to start?" intro="Start with your child's age." />
            <AgeGroupGrid />
          </div>
        </div>
      </section>

      <section className="container-x section-pad">
        <SectionHeading
          label="Where classes happen"
          title="One hour, once a week"
          intro="New lessons every week, and families can enroll any time during the school year."
        />
        <ClassFormatGrid />
      </section>

      <FaqSection faqs={programFaqs} />
    </>
  );
}
