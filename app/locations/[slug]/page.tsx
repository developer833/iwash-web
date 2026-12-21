import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { areaExtras } from "@/lib/areaPages";
import { areaPhotos, type AreaPhoto } from "@/lib/areaPhotos";
import { articles } from "@/lib/articles";
import { audiences } from "@/lib/audiences";
import { getLocation } from "@/lib/locations";
import { areaShareImage, pageMetadata } from "@/lib/metadata";
import { getPriceList } from "@/lib/pricing";
import { formatRupees } from "@/lib/format";
import { getServicePage } from "@/lib/servicePages";
import { ButtonLink } from "@/components/ui/Button";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { HangingOffer } from "@/components/home/HangingOffer";
import { PriceEstimator } from "@/components/prices/PriceEstimator";
import { whatsappHref } from "@/components/site/WhatsAppButton";

export function generateStaticParams() {
  return site.areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const area = site.areas.find((a) => a.slug === slug);
  if (!area) return {};
  const content = getLocation(slug);
  const photo = areaPhotos[slug]?.[0];
  return pageMetadata({
    title: content?.title ?? `Laundry pickup and delivery in ${area.name}`,
    description: content?.description ?? area.blurb,
    path: `/locations/${area.slug}`,
    image: photo ? areaShareImage(slug, photo.alt) : undefined,
  });
}

const link = "font-semibold text-iwash-primary underline-offset-4 hover:underline";
const h2 = "display display-sm text-iwash-neutral";
const shell = "mx-auto max-w-[1280px] px-5 md:px-10";
const pill = "inline-flex rounded-full bg-iwash-border px-4 py-2 text-sm font-bold text-iwash-neutral transition-colors hover:bg-iwash-primary hover:text-white";

function Photo({ photo, className = "", sizes, preload }: { photo: AreaPhoto; className?: string; sizes: string; preload?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] bg-iwash-border ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover"
        style={{ objectPosition: photo.focal }}
      />
    </div>
  );
}

export default async function AreaPage({ params }: PageProps<"/locations/[slug]">) {
  const { slug } = await params;
  const area = site.areas.find((a) => a.slug === slug);
  const content = getLocation(slug);
  const extra = areaExtras[slug];
  const photos = areaPhotos[slug];
  if (!area || !content || !extra || !photos) notFound();

  const list = await getPriceList();
  const others = site.areas.filter((a) => a.slug !== area.slug);
  const pageUrl = `${site.url}/locations/${area.slug}`;
  const name = area.name;
  const subs = content.localities;
  const chat = whatsappHref(`Hi iWash, I would like to book a laundry pickup in ${name}.`);
  const delivery = list?.delivery ?? [];

  const faqs = [
    ...content.faqs,
    { q: `Is there a laundry service near me in ${name}?`, a: `Yes. iWash collects from your door ${extra.near}, including ${subs.slice(0, 4).join(", ")} and nearby localities, so there is no shop to travel to. Book a pickup slot in the app.` },
    { q: `How long does laundry take in ${name}?`, a: `${site.delivery.summary} Confirm the date for bulky or delicate items when you book.` },
    { q: `Do you offer ironing and dry cleaning ${extra.near}?`, a: `Yes. Ironing is a service on its own and wash and fold covers everyday clothes. For dry cleaning, call us with your garments and we give you a quote before pickup.` },
    { q: `Is laundry charged per kg in ${name}?`, a: "No. Most items are priced individually and every price includes GST, so you know the cost before we collect. Only a few bulky items, such as carpets and curtains, are priced per kilogram." },
  ];

  const placeName = `${name}, ${site.city}, ${site.region}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Locations", item: `${site.url}/locations` },
        { "@type": "ListItem", position: 3, name, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: `Laundry pickup and delivery in ${name}`,
      serviceType: "Laundry and dry cleaning pickup and delivery",
      description: content.intro,
      url: pageUrl,
      image: `${site.url}${photos[0].src}`,
      provider: { "@id": `${site.url}/#business` },
      areaServed: [
        { "@type": "Place", name: placeName, containedInPlace: { "@type": "City", name: site.city } },
        ...subs.map((s) => ({ "@type": "Place", name: `${s}, ${site.city}` })),
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "iWash services",
        url: `${site.url}/prices`,
        itemListElement: site.services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.summary },
          areaServed: { "@type": "Place", name: placeName },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <div className="relative"><HangingOffer compact /></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />

      {/* Hero */}
      <header className="bg-gradient-to-b from-[#e9fbfd] to-white">
        <div className={`${shell} grid gap-10 pb-14 pt-[calc(var(--header-h)+1.5rem)] md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-12 md:pb-20`}>
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-iwash-ink-soft">
                <li><Link href="/" className="hover:text-iwash-primary">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/locations" className="hover:text-iwash-primary">Locations</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-iwash-neutral">{name}</li>
              </ol>
            </nav>
            <p className="eyebrow mb-4 mt-8">Laundry service in {name}, {site.city}</p>
            <h1 className="display display-md max-w-2xl text-iwash-neutral">{content.heading}</h1>
            <p className="lede mt-5 max-w-xl">{content.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href={site.app.href} size="lg">Book a pickup</ButtonLink>
              <ButtonLink href="#estimate" variant="secondary" size="lg">Get a price estimate</ButtonLink>
              {chat ? <ButtonLink href={chat} variant="ghost" size="lg">WhatsApp us</ButtonLink> : null}
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-iwash-neutral">
              <li>Free standard delivery in {site.delivery.standardDays} days</li>
              <li>Priced per item, GST included</li>
              <li>Washed at our own facility</li>
            </ul>
          </div>
          <Photo photo={photos[0]} className="aspect-[4/3] shadow-[0_30px_80px_-40px_rgba(8,51,68,0.6)]" sizes="(min-width: 768px) 46vw, 92vw" preload />
        </div>
      </header>

      <div className="space-y-20 pb-24 pt-14 md:space-y-28 md:pt-20">
        {/* Sub-locations */}
        <section aria-labelledby="area-localities" className={`${shell} soft-in`}>
          <h2 id="area-localities" className={h2}>Laundry near you {extra.near}: places we collect from</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-[1fr_1.1fr] md:gap-14">
            <div className="space-y-4 leading-relaxed text-iwash-ink-soft">
              {extra.about.map((p) => <p key={p}>{p}</p>)}
              <p>
                Searching for a laundry service near {subs[0]}, {subs[1]} or {subs[2]}? Book in the iWash app and we
                collect from your door, whichever of these places you are in.
              </p>
            </div>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {subs.map((s) => (
                <li key={s} className="rounded-2xl bg-white px-4 py-3 text-sm font-bold text-iwash-neutral ring-1 ring-iwash-neutral/10">
                  <span className="block text-iwash-primary">{s}</span>
                  <span className="text-xs font-medium text-iwash-ink-soft">Laundry pickup</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Estimate */}
        {list ? (
          <section id="estimate" aria-labelledby="area-estimate" className={`${shell} scroll-mt-24 soft-in`}>
            <h2 id="area-estimate" className={h2}>Laundry price estimate for {name}</h2>
            <p className="mt-3 max-w-2xl text-iwash-ink-soft">
              Tap the items you want to send and see the cost straight away. These are the same prices as in the
              app. <Link href="/prices" className={link}>See the full price list</Link>.
            </p>
            <div className="mt-8">
              <PriceEstimator list={list} bookingHref={site.app.href} bookingLabel="Book a pickup" />
            </div>
            {delivery.length ? (
              <ul aria-label="Delivery options" className="mt-6 flex flex-wrap gap-3 text-sm font-bold text-iwash-neutral">
                {delivery.map((d) => (
                  <li key={d.name} className="rounded-full bg-white px-5 py-2.5 ring-1 ring-iwash-border">
                    {d.name}: {d.price === 0 ? "Free" : formatRupees(d.price)}
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ) : null}

        {/* Services */}
        <section aria-labelledby="area-services" className={`${shell} soft-in`}>
          <h2 id="area-services" className={h2}>Wash and fold, ironing and dry cleaning {extra.near}</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-iwash-ink-soft">
            Everything is collected from your door in {name}, cleaned at our own facility and delivered back.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {extra.services.map((s) => {
              const page = getServicePage(s);
              if (!page) return null;
              const photo = page.photos[0];
              return (
                <li key={s}>
                  <Link href={`/services/${s}`} className="group block overflow-hidden rounded-3xl bg-white ring-1 ring-iwash-neutral/10 transition-shadow hover:shadow-[0_24px_50px_-30px_rgba(8,51,68,0.6)]">
                    <div className="relative aspect-[3/2]">
                      <Image src={photo.src!} alt={photo.alt} fill sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" style={{ objectPosition: photo.focal }} />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-extrabold tracking-tight text-iwash-neutral">{page.name} {extra.near}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-iwash-ink-soft">{page.description}</p>
                      <span className="mt-3 inline-block text-sm font-bold text-iwash-primary">View service &rarr;</span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* About the place + facility */}
        <section aria-labelledby="area-experience" className={`${shell} grid gap-10 md:grid-cols-2 md:items-center md:gap-16 soft-in`}>
          <Photo photo={photos[1]} className="aspect-[3/2]" sizes="(min-width: 768px) 46vw, 92vw" />
          <div>
            <p className="eyebrow">About our facility</p>
            <h2 id="area-experience" className={`${h2} mt-4`}>{content.experience.heading}</h2>
            {content.experience.paragraphs.map((t) => (
              <p key={t} className="mt-4 max-w-xl leading-relaxed text-iwash-ink-soft">{t}</p>
            ))}
            <address className="mt-5 text-sm not-italic leading-relaxed text-iwash-ink-soft">
              <strong className="font-semibold text-iwash-neutral">{site.name}</strong><br />
              {site.address.street}<br />
              {site.address.locality} {site.address.postalCode}, {site.address.region}
            </address>
          </div>
        </section>

        {/* How it works */}
        <section aria-labelledby="area-how" className={`${shell} soft-in`}>
          <h2 id="area-how" className={h2}>How laundry pickup works in {name}</h2>
          <ol className="mt-6 grid gap-6 border-t border-iwash-border pt-6 sm:grid-cols-2 md:grid-cols-5">
            {site.steps.map((step, i) => (
              <li key={step.id}>
                <span className="text-sm font-bold tabular-nums text-iwash-primary">0{i + 1}</span>
                <p className="mt-1 text-lg font-extrabold tracking-tight text-iwash-neutral">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-iwash-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Audiences */}
        <section aria-labelledby="area-audiences" className={`${shell} soft-in`}>
          <h2 id="area-audiences" className={h2}>Who uses iWash {extra.near}</h2>
          <ul className="mt-6 grid gap-6 border-t border-iwash-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.audiences.map((a) => (
              <li key={a.title}>
                <h3 className="text-lg font-extrabold tracking-tight text-iwash-neutral">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-iwash-ink-soft">{a.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap gap-3">
            {audiences.map((a) => (
              <Link key={a.slug} href={`/${a.slug}`} className={pill}>{a.heading}</Link>
            ))}
          </p>
        </section>

        {/* FAQ */}
        <section aria-labelledby="area-faq" className={`${shell} grid gap-8 md:grid-cols-[1fr_1.6fr] md:gap-14 soft-in`}>
          <h2 id="area-faq" className={h2}>Laundry {extra.near}: common questions</h2>
          <div className="divide-y divide-iwash-border border-y border-iwash-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold tracking-tight text-iwash-neutral [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-iwash-border text-iwash-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-iwash-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Booking */}
        <section aria-labelledby="area-cta" className={shell}>
          <div className="rounded-[2rem] bg-gradient-to-br from-[#083344] to-[#0e7490] px-6 py-12 text-white md:px-14 md:py-16">
            <div className="grid gap-8 md:grid-cols-2 md:items-end">
              <h2 id="area-cta" className="display display-md">Book a laundry pickup {extra.near}.</h2>
              <div>
                <p className="max-w-md text-lg leading-relaxed text-white/80">
                  Download the iWash app, choose a time slot and we collect from your door.
                </p>
                <StoreBadges className="mt-6" />
                <p className="mt-5 text-sm text-white/80">
                  Or call <a href={site.contact.phoneHref} className="font-semibold text-white underline underline-offset-4">{site.contact.phone}</a>
                  {chat ? <> or <a href={chat} className="font-semibold text-white underline underline-offset-4">WhatsApp us</a></> : null}.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* More places, guides and sources */}
        <section aria-labelledby="area-more" className={shell}>
          <h2 id="area-more" className="text-xl font-extrabold tracking-tight text-iwash-neutral">More laundry pickup areas</h2>
          <p className="mt-4 flex flex-wrap gap-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/locations/${o.slug}`} className={pill}>Laundry service in {o.name}</Link>
            ))}
            <Link href="/laundry-service-kochi" className={pill}>Laundry service in Kochi</Link>
            <Link href="/locations" className={pill}>All areas</Link>
          </p>
          <ul className="mt-6 space-y-2 text-sm">
            {["how-laundry-pickup-and-delivery-works-kochi", "laundry-service-cost-kochi"].map((g) => (
              <li key={g}>
                <Link href={`/blog/${g}`} className={link}>{articles.find((a) => a.slug === g)!.title}</Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-6 border-t border-iwash-border pt-6 text-xs leading-relaxed text-iwash-ink-soft ">
            <div>
              <p className="font-bold uppercase tracking-[0.14em]">Learn more about {name}</p>
              <ul className="mt-2 space-y-1">
                {extra.sources.map((s) => (
                  <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-iwash-primary">{s.label}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
