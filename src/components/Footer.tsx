import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/content";
import { FooterCurtain } from "./FooterCurtain";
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
    <footer className="p-1">
      <div className="relative isolate overflow-hidden rounded-3xl">
        <div className="relative overflow-hidden bg-[#030202]">
          <Image
            src="/images/footer-brick-wall.jpg"
            alt=""
            fill
            sizes="100vw"
            className="select-none object-cover object-top"
          />
          <div className="relative z-10 flex min-h-[34rem] flex-col items-center justify-center gap-8 px-5 py-32 text-center md:min-h-[40rem]">
            <h2 className="max-w-xl text-4xl text-cream md:text-6xl">Not sure which class is right?</h2>
            <ButtonLink href="/find-a-class" variant="cream">
              Find a Class
            </ButtonLink>
          </div>
          <FooterCurtain />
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
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-2">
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
              © {new Date().getFullYear()}{" "}
              <span className="font-semibold text-cream">Drama Kids International, Inc.</span> {site.tagline}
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
      </div>
    </footer>
  );
}
