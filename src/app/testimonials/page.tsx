import { PageHero, TestimonialCard } from "@/components/sections";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { VideoFacade } from "@/components/VideoFacade";
import { SectionHeading } from "@/components/ui";
import { images, testimonials, videoTestimonials } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Parent & Teacher Testimonials",
  description:
    "Parents, teachers and students share how Drama Kids drama classes build confidence, self-esteem and communication skills.",
  path: "/testimonials",
});

export default function Testimonials() {
  return (
    <>
      <PageHero
        tone="coral"
        eyebrow="Testimonials"
        title={<> In their own <br /><span className="text-sun">words</span></>}
        intro="Parents, teachers and students on what Drama Kids has meant for confidence, self-esteem and communication."
        image={images.smiling}
        crumbs={[{ name: "Testimonials", path: "/testimonials" }]}
      />

      <section className="container-x section-pad">
        <p className="label mb-10 text-center">Family stories</p>
        <TestimonialSlider />
        <ul className="mx-auto mt-20 grid max-w-[60rem] gap-1 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} testimonial={t} pinAuthor />
          ))}
        </ul>
      </section>

      <section className="container-x section-pad !pt-0">
        <SectionHeading label="Watch" title="Video stories" />
        <div className="mt-14 grid gap-1 md:grid-cols-2">
          {videoTestimonials.map((id, i) => (
            <div key={id} className="relative grid aspect-video overflow-hidden angled-card bg-navy">
              <VideoFacade id={id} title={`Drama Kids video testimonial ${i + 1}`} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
