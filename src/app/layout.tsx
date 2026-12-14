import type { Metadata, Viewport } from "next";
import { Bebas_Neue, DM_Mono, Parkinsans } from "next/font/google";
import { CurtainIntro } from "@/components/CurtainIntro";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { asset } from "@/lib/asset";
import { site } from "@/lib/content";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const display = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const mono = DM_Mono({ weight: "400", subsets: ["latin"], variable: "--font-mono-label" });

const parkinsans = Parkinsans({
  variable: "--font-parkinsans",
  subsets: ["latin"],
  adjustFontFallback: false,
});

const defaultTitle = "Drama Kids | After-School Drama & Acting Classes for Kids";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: "%s | Drama Kids",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "drama classes for kids",
    "acting classes for kids",
    "after-school drama program",
    "kids theater classes",
    "public speaking for kids",
    "drama camps",
  ],
  openGraph: {
    title: defaultTitle,
    description: site.description,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#1b2a49",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${parkinsans.variable} antialiased`}>
      <body className="relative isolate flex min-h-dvh flex-col">
        <style>{`:root{--curtain-image:url("${asset("/images/curtain-velvet.jpg")}");--stage-floor-image:url("${asset("/images/stage-floor.jpg")}")}`}</style>
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <CurtainIntro />
        <GuideLines />
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-sun px-4 py-2 font-semibold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className={`${display.variable} ${mono.variable} flex-1`}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

/** Three faint vertical lines splitting the 1280px column into quarters, behind all content. */
function GuideLines() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
      <div className="container-x relative h-full">
        {[25, 50, 75].map((left) => (
          <span key={left} className="absolute inset-y-0 w-px bg-navy/[0.08]" style={{ left: `${left}%` }} />
        ))}
      </div>
    </div>
  );
}
