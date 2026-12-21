import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { ServiceBento } from "@/components/service/ServiceBento";
import { ScrollProgress, ServiceDock, WordBand } from "@/components/service/ServiceEffects";
import { ServiceHero } from "@/components/service/ServiceHero";
import { ServicePrices } from "@/components/service/ServicePrices";
import { ServiceStory } from "@/components/service/ServiceStory";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { HangingOffer } from "@/components/home/HangingOffer";
import { pageMetadata, serviceShareImage } from "@/lib/metadata";
import { getServicePage, servicePages, servicePalette } from "@/lib/servicePages";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const page = getServicePage((await params).slug);
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: `/services/${page.slug}`,
    image: serviceShareImage(page.slug, page.photos[0].alt),
  });
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const page = getServicePage((await params).slug);
  if (!page) notFound();

  const url = `${site.url}/services/${page.slug}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/#services` },
        { "@type": "ListItem", position: 3, name: page.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: page.title,
      serviceType: page.name,
      description: page.description,
      url,
      image: `${site.url}${page.photos[0].src}`,
      // The business itself is declared once in the root layout.
      provider: { "@id": `${site.url}/#business` },
      areaServed: [{ "@type": "City", name: site.city }, { "@type": "State", name: site.region }],
    },
  ];

  const { accent, glow, deep, tint } = servicePalette;
  const story = <ServiceStory page={page} />;
  const bento = <ServiceBento page={page} />;

  return (
    <div style={{ "--accent": accent, "--glow": glow, "--deep": deep, "--tint": tint } as CSSProperties}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <div className="relative"><HangingOffer compact /></div>
      <ScrollProgress />

      <ServiceHero page={page} />
      <WordBand words={page.marquee} />
      {page.bentoFirst ? bento : story}
      {page.bentoFirst ? story : bento}

      {/* Curtain reveal and parallax */}
      <section aria-label={page.band} className="relative bg-[var(--deep)]">
        <ParallaxImage photo={page.photos[2]} aspect="h-[70svh] w-full" sizes="100vw" drift={8} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent" />
        <p className="display display-lg absolute inset-x-0 bottom-0 px-5 pb-10 text-white md:px-10 md:pb-16">{page.band}</p>
      </section>

      <ServicePrices name={page.name} rule={page.price} />

      <section aria-labelledby="faq-heading" className="bg-[var(--tint)] py-20 md:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 md:grid-cols-[1fr_1.6fr] md:px-10">
          <h2 id="faq-heading" className="display display-md text-iwash-neutral">
            Questions, answered
          </h2>
          <div className="space-y-3">
            {page.faqs.map((faq) => (
              <details key={faq.q} className="group rounded-3xl bg-white p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold tracking-tight text-iwash-neutral [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span aria-hidden="true" className="text-2xl text-[var(--accent)] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-iwash-ink-soft">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="turnaround-heading" className="bg-iwash-surface py-16 md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-10">
          <h2 id="turnaround-heading" className="display display-sm text-iwash-neutral">
            {page.name}: turnaround and pickup areas
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-iwash-ink-soft">
            {page.price.kind === "quote" ? "The return date is confirmed with your quote." : `${site.delivery.summary} For bulky or delicate items, confirm the date when you book.`}
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {site.areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/locations/${a.slug}`} className="inline-flex rounded-full bg-iwash-border px-4 py-2 text-sm font-bold text-iwash-neutral hover:bg-iwash-primary hover:text-white">
                  {page.name} pickup in {a.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[var(--accent)]">
            <Link href="/laundry-service-kochi" className="underline underline-offset-4">Laundry service in Kochi</Link>
            <Link href="/blog" className="underline underline-offset-4">Laundry guides</Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="related-heading" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <h2 id="related-heading" className="display display-md text-iwash-neutral">
            Goes well with
          </h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {page.related.flatMap((slug) => {
              const other = getServicePage(slug);
              if (!other) return [];
              return (
                <li key={slug}>
                  <Link href={`/services/${slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem]">
                    <Image
                      src={other.photos[0].src!}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 92vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-black/75 to-transparent" />
                    <span className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-white">
                      <span className="display display-sm">{other.name}</span>
                      <span
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-iwash-neutral transition-transform group-hover:translate-x-1"
                      >
                        &rarr;
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="book-heading" className="bg-[var(--deep)] py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-5 md:grid-cols-2 md:items-end md:px-10">
          <h2 id="book-heading" className="display display-md">
            Book {page.name.toLowerCase()} from your sofa.
          </h2>
          <div>
            <p className="max-w-md text-lg leading-relaxed text-white/80">
              Download the app, choose a pickup slot and we collect from your door.
            </p>
            <StoreBadges className="mt-6" />
            <p className="mt-6 text-sm text-white/80">
              Or call{" "}
              <a href={site.contact.phoneHref} className="font-semibold text-white underline underline-offset-4">
                {site.contact.phone}
              </a>
            </p>
          </div>
        </div>
      </section>

      <ServiceDock name={page.name} quote={page.price.kind === "quote"} />
    </div>
  );
}
