import type { Metadata, Viewport } from "next";
import { INDEXABLE, SITE, SITE_URL } from "./site";
import { CATEGORIES } from "@/components/sites/intense/prices";
import { DOCTORS } from "@/components/sites/intense/staff";
import { Header } from "@/components/sites/intense/Header";
import { Hero } from "@/components/sites/intense/Hero";
import { About } from "@/components/sites/intense/About";
import { Services } from "@/components/sites/intense/Services";
import { Smile } from "@/components/sites/intense/Smile";
import { Team } from "@/components/sites/intense/Team";
import { Reviews } from "@/components/sites/intense/Reviews";
import { Advice } from "@/components/sites/intense/Advice";
import { Footer } from "@/components/sites/intense/Footer";
import { WindowHost } from "@/components/sites/intense/win/WindowHost";
import { CallButton } from "@/components/sites/intense/CallButton";
import { SiteScripts } from "@/components/sites/intense/SiteScripts";
import { Reveal } from "@/components/sites/intense/motion/Reveal";
import { SeasonDefs } from "@/components/sites/intense/season/SeasonDefs";
import { IS_NY } from "@/components/sites/intense/edition";

import { ASSET_V, v } from "@/components/sites/intense/assetVersion";

const THEME = "/sites/intense/theme";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
  robots: INDEXABLE
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: SITE.locale,
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0B0A07", colorScheme: "dark" };

// schema.org data for search engines: the clinic, its address, hours and services.
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": `${SITE_URL}/#clinic`,
  name: SITE.name,
  url: `${SITE_URL}/`,
  description: SITE.description,
  image: `${SITE_URL}/opengraph-image.jpg`,
  logo: `${SITE_URL}/icon-512.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  hasMap: SITE.maps,
  telephone: "+380961680000",
  email: "intensedentalclinic@gmail.com",
  areaServed: { "@type": "City", name: SITE.address.city },
  priceRange: SITE.priceRange,
  knowsLanguage: "uk",
  sameAs: [SITE.instagram],
  openingHoursSpecification: SITE.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days,
    opens: h.opens,
    closes: h.closes,
  })),
  medicalSpecialty: "Dentistry",
  availableService: CATEGORIES.map((c) => ({ "@type": "MedicalProcedure", name: c.title })),
  currenciesAccepted: "UAH, EUR",
  employee: DOCTORS.map((d) => ({ "@type": "Person", name: d.fullName, jobTitle: d.role })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />
      <link rel="stylesheet" href={v(`${THEME}/css/reset.css`)} precedence="default" />
      <link rel="stylesheet" href={v(`${THEME}/css/style.css`)} precedence="default" />
      <link rel="stylesheet" href={v("/sites/intense/intense.css")} precedence="high" />
      <link rel="stylesheet" href={v("/sites/intense/motion-core.css")} precedence="high" />
      {IS_NY && (
        <>
          <link rel="stylesheet" href={v("/sites/intense/motion.css")} precedence="high" />
          <link rel="stylesheet" href={v("/sites/intense/decor.css")} precedence="high" />
          <link rel="stylesheet" href={v("/sites/intense/season-ny.css")} precedence="high" />
        </>
      )}
      {/* redesign layer: palette, type, surfaces, scroll reveal — loaded last */}
      <link rel="stylesheet" href={v("/sites/intense/redesign.css")} precedence="redesign" />
      {/* every window: one frame and set of rules (7 Dec 2026) */}
      <link rel="stylesheet" href={v("/sites/intense/win.css")} precedence="windows" />
      {/* booking block + booking window on a light ground (18 Dec 2026) */}
      <link rel="stylesheet" href={v("/sites/intense/booking-light.css")} precedence="booking" />
      {/* 8th services card, price list, site-wide type/contrast pass (18 Dec 2026) */}
      <link rel="stylesheet" href={v("/sites/intense/polish.css")} precedence="polish" />
      {IS_NY && <SeasonDefs />}
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Smile />
        <Reviews />
        <Team />
        <Advice />
      </main>
      <Footer />
      <WindowHost />
      <CallButton />
      <SiteScripts version={ASSET_V} />
      <Reveal />
    </>
  );
}
