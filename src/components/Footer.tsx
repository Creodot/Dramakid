import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/content";
import { NewsletterForm } from "./NewsletterForm";
import { ButtonLink, externalLinkProps } from "./ui";

const columns = [
  {
    title: "About",
    links: [
      { label: "Our Story", href: "/our-story" },
      { label: "Programs", href: "/programs" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "For parents",
    links: [
      { label: "Find a Class", href: "/find-a-class" },
      { label: "Camps & Events", href: "/camps" },
      { label: "Take 2 Performance", href: "/programs/take-2" },
      { label: "Bring us to your school", href: "/contact" },
    ],
  },
  {
    title: "Join us",
    links: [
      { label: "Own a Franchise", href: site.franchiseUrl },
      { label: "Teach with us", href: "/contact" },
      { label: "Privacy Policy", href: "https://dramakids.com/privacy-policy" },
    ],
  },
];

/** CTA photo band, giant wordmark, then newsletter + link columns, as in the reference footer. */
export function Footer() {
  return (
    <footer className="relative">
      <div className="relative overflow-hidden rounded-t-3xl">
        <div className="footer-backdrop absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-black/60" />

        <div className="relative flex flex-col items-center gap-8 px-5 pb-10 pt-32 text-center md:pt-44">
          <h2 className="max-w-xl text-4xl text-cream md:text-6xl">
            Not sure which class is right?
          </h2>
          <ButtonLink href="/find-a-class" variant="cream">
            Find a Class
          </ButtonLink>
          <Image
            src="/images/drama-kids-marquee.png"
            alt="Drama Kids"
            width={2000}
            height={667}
            sizes="(min-width: 1360px) 78rem, 92vw"
            className="mt-12 h-auto w-[92vw] max-w-[78rem] select-none drop-shadow-[0_0_40px_rgb(255_170_80/0.35)] md:mt-20"
          />
        </div>
      </div>

      {/* Stage floor: wooden planks under the links. */}
      <div className="stage-floor relative overflow-hidden text-cream/70">
        <div className="container-x relative grid gap-12 pb-12 pt-20 md:grid-cols-4">
          <div className="flex flex-col gap-4">
            <p className="font-semibold text-cream">
              Subscribe to the
              <br />
              Drama Kids newsletter
            </p>
            <NewsletterForm />
          </div>
          <div className="hidden md:block" />
          <div className="grid grid-cols-3 gap-8 md:col-span-2">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="label mb-4 !text-cream/60">{col.title}</h3>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        {...externalLinkProps(l.href)}
                        className="text-sm font-medium text-cream transition-colors hover:text-sun"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="container-x relative flex flex-col justify-between gap-4 border-t border-cream/15 py-6 text-sm sm:flex-row sm:items-center">
          <p>
            © 2026{" "}
            <span className="font-semibold text-cream">
              Drama Kids International, Inc.
            </span>{" "}
            {site.tagline}
          </p>
          <ul className="flex gap-4">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...externalLinkProps(s.href)}
                  className="text-sm font-semibold text-cream hover:text-sun"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
