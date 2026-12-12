import type { Metadata } from "next";
import { PageHero, TestimonialCard } from "@/components/sections";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { SectionHeading } from "@/components/ui";
import { images, testimonials, videoTestimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Parents, teachers and students share how Drama Kids builds confidence, self-esteem and communication.",
};

export default function Testimonials() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="In their own words"
        intro="Parents, teachers and students on what Drama Kids has meant for confidence, self-esteem and communication."
        image={images.smiling}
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
          {videoTestimonials.map((id) => (
            <div key={id} className="aspect-video overflow-hidden rounded-2xl bg-navy">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${id}`}
                title="Drama Kids video testimonial"
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="size-full"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
