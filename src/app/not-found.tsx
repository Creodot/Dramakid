import type { Metadata } from "next";
import { PageHero } from "@/components/sections";
import { ButtonLink } from "@/components/ui";
import { images } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      title="This scene isn't in the script"
      intro="The page you're looking for has moved or never existed."
      image={images.line}
    >
      <ButtonLink href="/" variant="cream">
        Back to home
      </ButtonLink>
    </PageHero>
  );
}
