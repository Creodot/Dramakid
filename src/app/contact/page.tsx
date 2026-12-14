import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/sections";
import { ButtonLink } from "@/components/ui";
import { images } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact Drama Kids about after-school drama classes, bringing Drama Kids to your school, or teaching with us. Messages reach the national office.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <PageHero
        tone="lilac"
        eyebrow="Contact us"
        title={<> Let&apos;s get <br /><span className="text-sun">connected</span></>}
        intro="Questions about classes, bringing Drama Kids to your school, or teaching with us? Send us a note."
        image={images.highFive}
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />

      <section className="container-x section-pad grid gap-1 lg:grid-cols-4">
        <div className="flex flex-col gap-6 p-2 lg:col-span-1 lg:pr-8">
          <p className="label">How it works</p>
          <h2 className="text-3xl">We&apos;re here to help</h2>
          <p className="text-sm">
            Messages go to the Drama Kids national office, who pass them to your local Drama Kids when needed. For class
            times near you, the quickest route is to find your local location.
          </p>
          <ButtonLink href="/find-a-class">Find a local Drama Kids</ButtonLink>
        </div>
        <div className="lg:col-span-2">
          <ContactForm />
        </div>
        <div className="relative hidden overflow-hidden angled-card lg:block">
          <Image
            src={images.teaching}
            alt="A Drama Kids teacher leading a class"
            fill
            sizes="25vw"
            className="object-cover"
          />
        </div>
      </section>
    </>
  );
}
