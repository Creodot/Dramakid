import type { Metadata } from "next";
import Image from "next/image";
import { preload } from "react-dom";
import { featureIcons } from "@/components/FeatureIcons";
import { PhotoTimeline, ProgramCard, Statement } from "@/components/sections";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { asset } from "@/lib/asset";
import { classTimeline, features, images, programs, skillCards } from "@/lib/content";

const leftStats = [
  { value: "50k+", label: ["Students", "on stage"] },
  { value: "1985", label: ["Year we", "began"] },
];
const rightStats = [
  { value: "1,500+", label: ["Locations", "worldwide"] },
  { value: "4–18", label: ["Ages we", "teach"] },
];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const featureColors = ["bg-sky", "bg-coral", "bg-mint", "bg-lilac"];

export default function Home() {
  // The poster is the hero's first paint, so fetch it before anything else.
  preload(asset("/videos/hero-poster.jpg"), { as: "image", fetchPriority: "high" });

  return (
    <>
      <section className="home-poster relative isolate flex items-end overflow-hidden bg-navy">
        <video
          className="absolute inset-0 size-full object-cover"
          poster={asset("/videos/hero-poster.jpg")}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Drama Kids students performing and playing drama games"
        >
          <source src={asset("/videos/hero-mobile.mp4")} type="video/mp4" media="(max-width: 767px)" />
          <source src={asset("/videos/hero.mp4")} type="video/mp4" />
        </video>
        <div className="poster-copy relative w-full px-5 pt-32 pb-9 text-white md:px-12 md:pb-14">
          <h1 className="speech">
            The difference
            <br />
            <span className="text-sun">is dramatic.</span>
          </h1>
          <p className="max-w-lg font-semibold md:text-lg">
            After-school drama classes that help kids build confidence, make friends and find their voice.
          </p>
          <ButtonLink href="/find-a-class" variant="sun">Find a Class</ButtonLink>
        </div>
      </section>

      {/* About: centred statement, stats either side of two photos */}
      <section className="container-x section-pad">
        <Statement label="Our story">
          Drama Kids began in 1985 with Helen O&apos;Grady, a television actress who believed drama could help every
          child speak up, think creatively and get along with others.
        </Statement>

        <div className="mt-20 grid grid-cols-2 gap-y-10 md:grid-cols-4">
          <StatColumn stats={leftStats} align="right" className="order-2 md:order-1" />
          <div className="relative order-1 col-span-1 aspect-[4/5] overflow-hidden angled-card md:order-2 md:mx-2">
            <Image
              src={images.laughing}
              alt="Students laughing together"
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative order-1 col-span-1 aspect-[4/5] overflow-hidden angled-card md:order-3 md:mx-2">
            <Image
              src={images.story}
              alt="A Drama Kids class"
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
          <StatColumn stats={rightStats} align="left" className="order-3 md:order-4" />
        </div>
      </section>

      {/* Programs: heading + horizontally scrolling photo cards */}
      <section className="section-pad !pt-0">
        <div className="container-x">
          <SectionHeading
            label="Programs"
            title={
              <>
                Our drama
                <br />
                programs
              </>
            }
          />
        </div>
        <div className="program-marquee mt-14 overflow-x-clip">
          <div className="program-marquee-track flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} inert={copy === 1} className="flex shrink-0 gap-4 pr-4">
                {programs.map((p, i) => (
                  <ProgramCard
                    key={p.slug}
                    program={p}
                    index={i}
                    className="w-[78vw] shrink-0 sm:w-[24rem] lg:w-[26.5rem]"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="container-x mt-10 flex justify-center">
          <ButtonLink href="/programs">All programs</ButtonLink>
        </div>
      </section>

      {/* Philosophy: oversized two-line title, four columns below */}
      <section className="container-x section-pad !pt-0">
        <h2 className="mx-auto w-fit text-[17vw] leading-[0.9] tracking-tight md:text-[150px]">
          <span className="block">the drama</span>
          <span className="block bg-lilac px-4 text-center -rotate-3">Kids way</span>
        </h2>
        <div id="skills" className="mt-16 grid scroll-mt-28 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {skillCards.map((s, i) => (
            <article key={s.title} className="angled-card bg-[#11111a] p-0.5">
              <div className={`h-full [clip-path:inherit] ${featureColors[i]}`}>
                <div className="relative aspect-[4/3] border-b-2 border-[#11111a]">
                  <Image src={s.image} alt="" fill sizes="(min-width: 1280px) 302px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5 pb-6">
                  <h3 className="skill-title">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed">{s.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Features: soft yellow panel, copy left, puppet centre, icon list right */}
      <section id="learning" className="panel-inset scroll-mt-24">
        <div className="angled-panel bg-[#ffdb75] px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto grid max-w-[80rem] items-center gap-12 lg:grid-cols-4">
            <div className="flex flex-col gap-6">
              <h2 className="text-4xl md:text-5xl">
                Kids learn
                <br />
                by doing.
              </h2>
              <p className="text-sm">
                Every class is one hour, once a week, after school. Each one mixes 4–6 activities so kids speak, move,
                imagine and perform every single week.
              </p>
              <ButtonLink href="/programs">How classes work</ButtonLink>
            </div>
            <Image
              src={asset("/images/sock-king-full.webp")}
              alt="A striped sock puppet wearing a gold crown"
              width={1033}
              height={1522}
              unoptimized
              className="order-last -mb-20 h-auto w-full max-w-[19rem] self-end justify-self-center md:-mb-28 lg:order-none lg:col-span-2 lg:max-w-[23rem]"
            />
            <ul className="flex flex-col gap-8">
              {features.map((f, i) => {
                const Icon = featureIcons[i];
                return (
                  <li key={f.title} className="flex gap-4">
                    <span
                      className={`grid size-12 shrink-0 place-items-center angled-icon text-navy ${featureColors[i]}`}
                    >
                      <Icon />
                    </span>
                    <div>
                      <h3 className="text-base">{f.title}</h3>
                      <p className="mt-1 text-sm">{f.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <PhotoTimeline image={images.teaching} steps={classTimeline} />

      {/* Testimonials: big centred rotating quote */}
      <section className="container-x section-pad !pt-0">
        <p className="label mb-10 text-center">Family stories</p>
        <TestimonialSlider />
      </section>
    </>
  );
}

function StatColumn({
  stats,
  align,
  className = "",
}: {
  stats: { value: string; label: string[] }[];
  align: "left" | "right";
  className?: string;
}) {
  return (
    <dl
      className={`flex flex-col justify-between gap-8 px-2 py-2 md:px-4 ${align === "right" ? "md:items-end md:text-right" : ""} ${className}`}
    >
      {stats.map((s) => (
        <div key={s.value} className="flex flex-col gap-1 md:flex-row md:items-center md:gap-3">
          <dt className="order-2 text-xs leading-tight">
            {s.label[0]}
            <br />
            {s.label[1]}
          </dt>
          <dd className="stat text-4xl text-navy md:text-5xl xl:text-6xl">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
