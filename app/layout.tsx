import type { Metadata } from "next";
import Script from "next/script";
import { site } from "@/lib/site";
import { shareImages } from "@/lib/metadata";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { FloatingContact } from "@/components/site/FloatingContact";
import { Analytics } from "@/components/site/Analytics";
import "./globals.css";

const title = `${site.name} | Doorstep Laundry in ${site.region}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  verification: {
    google: "C4AyzEYpUeCaZ0z9pvjdWnRq4ArgioyqumEFvWGYIDI",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description: site.description,
    url: "/",
    locale: "en_IN",
    images: [shareImages.default],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: [shareImages.default.url],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  description: site.description,
  sameAs: [site.app.stores.android.href, site.app.stores.ios.href],
  image: `${site.url}/wash.webp`,
  logo: `${site.url}${site.logo.src}`,
  telephone: "+91-95445-00084",
  email: site.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  ...(site.hours
    ? {
        openingHoursSpecification: site.hours.store.flatMap((row) =>
          row.ranges.map(([opens, closes]) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: row.days,
            opens,
            closes,
          })),
        ),
      }
    : {}),
  areaServed: [
    { "@type": "State", name: site.region },
    ...site.areas.map((a) => ({
      "@type": "Place",
      name: `${a.name}, ${site.city}`,
    })),
  ],
  makesOffer: site.services.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.name, description: s.summary },
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <SmoothScroll />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <MotionProvider>
          <AnnouncementBar />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingContact />
        </MotionProvider>
        <Script id="gtm-init" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
gtag('js', new Date());
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
        </Script>
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-5BWKMZM9" />
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-TFWC2HN5" />
        <Script id="microsoft-clarity">
          {`(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zwxhbb3iob");`}
        </Script>
      </body>
    </html>
  );
}
