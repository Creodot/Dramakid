import type { Metadata } from "next";
import { Parkinsans } from "next/font/google";
import { CurtainIntro } from "@/components/CurtainIntro";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const parkinsans = Parkinsans({
  variable: "--font-parkinsans",
  subsets: ["latin"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: "Drama Kids | After-School Drama & Acting Classes",
    template: "%s | Drama Kids",
  },
  description:
    "The nation's largest after-school drama program. Drama and acting classes for ages 4–18 that build confidence, creativity and public speaking skills.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${parkinsans.variable} antialiased`}>
      <body className="relative isolate flex min-h-dvh flex-col">
        <CurtainIntro />
        <GuideLines />
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-sun px-4 py-2 font-semibold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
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
