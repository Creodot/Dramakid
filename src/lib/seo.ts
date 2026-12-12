import type { Metadata } from "next";
import { type Faq, site } from "./content";

export type Crumb = { name: string; path: string };

// app/opengraph-image.jpg; pages that set their own openGraph must list it again or they lose it.
const shareImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "The Drama Kids sign lit up in marquee bulbs on a dark brick stage wall",
};

/** Absolute URL on the live site for a root-relative path. */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}

export const organizationId = absoluteUrl("/#organization");

/** Title, description, canonical URL and social cards for one page. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const socialTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [shareImage],
    },
  };
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": organizationId,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: absoluteUrl("/images/drama-kids-logo.svg"),
  description: site.description,
  foundingDate: site.foundingDate,
  slogan: site.tagline,
  sameAs: site.social.map((s) => s.href),
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  publisher: { "@id": organizationId },
};
