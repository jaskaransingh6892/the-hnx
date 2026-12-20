import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AppLoader } from "@/components/layout/AppLoader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Analytics, AnalyticsNoScript } from "@/components/layout/Analytics";
import { Cursor } from "@/components/motion/Cursor";
import { ChapterRail } from "@/components/motion/ChapterRail";
import { FooterUncover } from "@/components/motion/FooterUncover";
import { PageTransition } from "@/components/motion/PageTransition";
import { SectionVeil } from "@/components/motion/SectionVeil";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/lib/site";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
});

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  variable: "--font-code",
});

const homeTitle = `Website Development, ERP & Cybersecurity | ${site.name}`;

/** The X handle, read off the social entry so it cannot drift from the profile link. */
const xHandle = site.socials.find((social) => "handle" in social)?.handle;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: homeTitle,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: homeTitle,
    description: site.description,
    url: site.url,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: site.description,
    ...(xHandle ? { site: xHandle, creator: xHandle } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
  ...(site.googleSiteVerification
    ? { verification: { google: site.googleSiteVerification } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#f7f9ff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

/**
 * One graph, two nodes, stable @ids so every other page can reference them.
 * Alternate names describe the spellings used for this brand.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      legalName: site.legalName,
      alternateName: [...site.alternateNames],
      url: site.url,
      description: site.description,
      slogan: site.tagline,
      email: site.email,
      telephone: site.phone,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/brand/icon-512.png`,
        width: 512,
        height: 512,
      },
      image: `${site.url}/brand/icon-512.png`,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        addressCountry: site.address.country,
      },
      // Worldwide stays first: it is how the business actually operates. The
      // city and state are added so local queries can resolve to this entity
      // too, without pretending the service area is limited to them.
      areaServed: [
        "Worldwide",
        { "@type": "City", name: site.address.locality },
        { "@type": "State", name: site.address.region },
      ],
      knowsAbout: [
        "Custom software development",
        "Artificial intelligence",
        "AI automation",
        "Private LLM deployment",
        "Computer vision",
        "Predictive analytics",
        "SaaS product development",
        "ERP software",
        "CRM software",
        "Web application development",
        "Mobile app development",
        "Cloud infrastructure",
        "Vulnerability assessment and penetration testing",
        "Website and API security audits",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: site.salesEmail,
          telephone: site.phone,
          areaServed: "Worldwide",
          availableLanguage: ["English", "Hindi"],
        },
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: site.email,
          areaServed: "Worldwide",
          availableLanguage: ["English", "Hindi"],
        },
      ],
      sameAs: site.socials.map((social) => social.href),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      alternateName: [...site.alternateNames],
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        {/* Without JS the scroll-reveal animations never run, so make sure
            every element they hide starts visible instead. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;filter:none!important;transform:none!important}.app-loader{display:none!important}html:has(.app-loader){overflow-y:auto!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen bg-ink-950 antialiased">
        <AnalyticsNoScript />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <SmoothScroll />
        <Cursor />
        <PageTransition />
        <AppLoader />
        <div id="app-content">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-hnx-blue focus:px-5 focus:py-2.5 focus:text-sm focus:text-white"
          >
            Skip to content
          </a>
          <ScrollProgress />
          <Navbar />
          <main id="main">{children}</main>
          <SectionVeil />
          <ChapterRail />
          <Footer />
          <FooterUncover />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
