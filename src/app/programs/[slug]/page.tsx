import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero, ProgramCard, Statement } from "@/components/sections";
import { ButtonLink, SectionHeading, accentBg, cardNumber } from "@/components/ui";
import { programs } from "@/lib/content";

// Every program page is prerendered, so a blocking read of params is fine.
export const instant = false;

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) return {};
  return { title: program.name, description: program.summary };
}

export default async function ProgramPage({ params }: PageProps<"/programs/[slug]">) {
  const { slug } = await params;
  const index = programs.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const program = programs[index];
  const others = programs.filter((p) => p.slug !== slug).slice(0, 3);
  const highlightColors = [accentBg[program.accent], "bg-mint", "bg-lilac"];

  return (
    <>
      <PageHero eyebrow={program.ages} title={program.name} intro={program.summary} image={program.image} />

      <section className="container-x section-pad">
        <Statement label="About this program" note={program.body[1]}>
          {program.body[0]}
        </Statement>

        <div className="mt-20 grid items-center gap-1 lg:grid-cols-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-span-2">
            <Image src={program.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col gap-6 p-6 lg:col-span-2 lg:p-12">
            <h2 className="text-3xl md:text-4xl">What&apos;s included</h2>
            <ul className="flex flex-col gap-6">
              {program.highlights.map((h, i) => (
                <li key={h} className="flex items-center gap-4">
                  <span className={`grid size-12 shrink-0 place-items-center rounded-lg text-sm font-bold text-navy ${highlightColors[Math.min(i, highlightColors.length - 1)]}`}>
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
