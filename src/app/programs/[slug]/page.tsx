import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PageHero, ProgramCard, Statement } from "@/components/sections";
import { ButtonLink, SectionHeading, accentBg, cardNumber } from "@/components/ui";
import { images, programs } from "@/lib/content";
import { absoluteUrl, organizationId, pageMetadata } from "@/lib/seo";

// A second photo per program (same order as `programs`) so the body doesn't repeat the hero.
const bodyPhotos = [images.highFive, images.laughing, images.story, images.teaching, images.smiling, images.wizard];

// Every program page is prerendered, so a blocking read of params is fine.
export const instant = false;

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) return {};
  return pageMetadata({
    title: `${program.name} Drama Classes (${program.ages})`,
    description: `${program.summary} ${program.body[0]}`.slice(0, 158).replace(/\s+\S*$/, "") + "…",
    path: `/programs/${program.slug}`,
  });
}

export default async function ProgramPage({ params }: PageProps<"/programs/[slug]">) {
  const { slug } = await params;
  const index = programs.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const program = programs[index];
  const others = programs.filter((p) => p.slug !== slug).slice(0, 3);
  const highlightColors = [accentBg[program.accent], "bg-mint", "bg-lilac"];
  const path = `/programs/${program.slug}`;
  const facts = [
    { label: "Who it's for", value: program.ages },
    { label: "Class length", value: "1 hour, weekly" },
    { label: "Enrollment", value: "Join any time" },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: `${program.name} by Drama Kids`,
          description: program.body.join(" "),
          url: absoluteUrl(path),
          image: absoluteUrl(program.image),
          educationalLevel: program.ages,
          provider: { "@id": organizationId },
        }}
      />
      <PageHero
        eyebrow={program.ages}
        title={program.name}
        intro={program.summary}
        image={program.image}
        crumbs={[
          { name: "Programs", path: "/programs" },
          { name: program.name, path },
        ]}
      />

      <section className="container-x pt-1">
        <dl className="grid gap-1 md:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1 rounded-2xl bg-white p-7 text-center">
              <dt className="text-xs uppercase tracking-wider">{f.label}</dt>
              <dd className="text-2xl font-semibold tracking-[-0.5px] text-navy">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-x section-pad">
        <Statement label="About this program" note={program.body[1]}>
          {program.body[0]}
        </Statement>

        <div className="mt-20 grid items-center gap-1 lg:grid-cols-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-span-2">
            <Image
              src={bodyPhotos[index]}
              alt={`Students in a Drama Kids ${program.name} class`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-6 p-6 lg:col-span-2 lg:p-12">
            <h2 className="text-3xl md:text-4xl">What&apos;s included</h2>
            <ul className="flex flex-col gap-6">
              {program.highlights.map((h, i) => (
                <li key={h} className="flex items-center gap-4">
                  <span
                    className={`grid size-12 shrink-0 place-items-center rounded-lg text-sm font-bold text-navy ${highlightColors[Math.min(i, highlightColors.length - 1)]}`}
                  >
                    {cardNumber(i)}
                  </span>
                  <span className="font-semibold text-navy">{h}</span>
                </li>
              ))}
            </ul>
            <ButtonLink href="/find-a-class">Find a class near you</ButtonLink>
          </div>
        </div>
      </section>

      <section className="container-x section-pad !pt-0">
        <SectionHeading label="Keep exploring" title="Other programs" />
        <div className="mt-14 grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p) => (
            <ProgramCard key={p.slug} program={p} index={programs.indexOf(p)} />
          ))}
        </div>
      </section>
    </>
  );
}
