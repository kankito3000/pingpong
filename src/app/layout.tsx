import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/site.config";
import "./globals.css";

/*
  Albert Sans, by Andreas Rasmussen (Copenhagen), SIL Open Font License.
  Self-hosted: no request leaves the site to load type.
*/
const albert = localFont({
  src: [
    { path: "./fonts/albert-sans-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/albert-sans-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-albert",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "Helvetica Neue", "Arial"],
});

/* Latin Extended (Polish, Czech, Turkish names): only downloaded when a page needs it. */
const albertExt = localFont({
  src: "./fonts/albert-sans-latin-ext-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-albert-ext",
  display: "swap",
  preload: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+100-125, U+128-130, U+134-137, U+139-148, U+14A-151, U+154-165, U+168-17E, U+18F, U+192, U+1CD-1CE, U+1E6-1EB, U+1FC-1FD, U+218-21B, U+232-233, U+259, U+2C7, U+2DD, U+1E80-1E85, U+1EF2-1EF3, U+1EF8-1EF9, U+2020, U+20A8, U+20B9-20BA, U+20BD, U+2113, U+A732",
    },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: a field guide to outdoor ping pong`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author.name }],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/feed.xml", title: site.name }] },
  },
  /* Hidden from search engines until launch day. See site.config.ts. */
  robots: site.live ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f3f5f4",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.locale} className={`${albert.variable} ${albertExt.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-ground"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="stack flex-1 pt-[var(--apart)]">
          {children}
        </main>
        <Footer />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            alternateName: site.shortName,
            url: site.url,
            description: site.description,
            inLanguage: site.locale,
          }}
        />
        {/* Vercel Analytics only exists on Vercel; skip it everywhere else. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
