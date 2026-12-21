import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { areaSentence, site } from "@/lib/site";
import { pageMetadata, photoShareImage } from "@/lib/metadata";
import { locations } from "@/lib/locations";
import { photos } from "@/lib/assets";
import { formatRupees, type ServiceType } from "@/lib/format";
import { getPriceList, type PriceList } from "@/lib/pricing";
import { getServicePage } from "@/lib/servicePages";
import { getArticle } from "@/lib/articles";
import { audiences } from "@/lib/audiences";
import { kochiPhotos, kochiSources } from "@/lib/areaPages";
import { ButtonLink } from "@/components/ui/Button";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { Bubbles } from "@/components/areas/Bubbles";
import { PriceEstimator } from "@/components/prices/PriceEstimator";
import { ScrollProgress, ServiceDock, WordBand } from "@/components/service/ServiceEffects";
import { Testimonials } from "@/components/testimonials/Testimonials";
import { Steps } from "@/components/kochi/Steps";
import { whatsappHref } from "@/components/site/WhatsAppButton";

/**
 * Kochi-wide service page, targeting "laundry service Kochi".
 *
 * The main H2s are questions a person (or an AI assistant) would ask, answered
 * directly beneath. Those answers also feed the FAQPage structured data, so the
 * markup and the visible copy cannot drift apart.
 *
 * Turnaround: standard delivery is free and takes 2 days; next-day and same-day
 * are paid options (confirmed by the business). Prices and delivery charges are
 * read from the live price list, never typed here.
 */

const path = "/laundry-service-kochi";
const pageUrl = `${site.url}${path}`;
const title = "Laundry Service in Kochi | Doorstep Pickup & Delivery | iWash";
const description =
  "Doorstep laundry, ironing and dry cleaning in Kakkanad, Infopark, Palarivattom, Aluva and Pukkattupady. Free 2-day delivery. 50% off your first app order.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  image: photoShareImage(photos.facility),
  // The title already ends in "| iWash".
  absoluteTitle: true,
});

const { phone, phoneHref } = site.contact;
const fullAddress = `${site.address.street}, ${site.address.locality} ${site.address.postalCode}, ${site.address.region}`;
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${fullAddress}`)}`;

const heading = "display display-md text-iwash-neutral";
const answer = "mt-5 max-w-2xl text-lg leading-relaxed text-iwash-ink-soft";
const link = "font-semibold text-iwash-primary underline-offset-4 hover:underline";
const shell = "mx-auto max-w-[1400px] px-5 md:px-10";

/** A representative item per card, so "from" prices are honest and specific. */
type Sample = { item: string; service: ServiceType; label: string };

const cards: { slug: string; span: string; sample?: Sample; note?: string }[] = [
  { slug: "wash-and-fold", span: "col-span-2 md:row-span-2", sample: { item: "Shirt", service: "wash-fold", label: "Shirt" } },
  { slug: "ironing", span: "col-span-2", sample: { item: "Shirt", service: "ironing-only", label: "Shirt" } },
  { slug: "dry-cleaning", span: "", note: "Quote by phone" },
  { slug: "bedsheets-and-covers", span: "", sample: { item: "Bedsheet (Double)", service: "wash-fold", label: "Double sheet" } },
  { slug: "blankets", span: "", sample: { item: "Normal Blanket", service: "wash-fold", label: "Blanket" } },
  { slug: "curtain-cleaning", span: "", sample: { item: "Curtains", service: "wash-fold", label: "Curtains" } },
  { slug: "carpet-cleaning", span: "", sample: { item: "Carpet", service: "wash-fold", label: "Carpet" } },
  { slug: "shoe-cleaning", span: "", sample: { item: "Shoes", service: "wash-fold", label: "Pair" } },
];
const moreSlugs = ["apparel", "inner-wear", "bath-linen", "pickup-delivery"];

const popular = ["Shirt", "T-Shirt", "Pants", "Jeans", "Churidar Top", "Saree", "Bedsheet (Double)", "Bath Towel"];

function priceOf(list: PriceList | null, name: string, service: ServiceType) {
  const item = list?.categories.flatMap((c) => c.items).find((i) => i.name === name);
  const price = item?.prices.find((p) => p.serviceType === service);
  return item && price ? `${formatRupees(price.price)}${item.perKg ? "/kg" : ""}` : null;
}

function paidDelivery(list: PriceList | null) {
  const paid = (list?.delivery ?? []).filter((d) => d.price > 0);
  return paid.map((d) => `${d.name.toLowerCase()} costs ${formatRupees(d.price)}`).join(" and ");
}

/** Question and answer pairs. Every one of them is visible on the page. */
function capsules(list: PriceList | null) {
  const paid = paidDelivery(list);
  return {
    send: {
      q: "What can I send in one iWash order?",
      a: "You can send everyday clothes, ironing, dry cleaning, bedsheets, curtains and shoes together in a single booking. We sort the bag at our facility, so you do not need separate pickups for separate services.",
    },
    cost: {
      q: "How much does laundry cost in Kochi with iWash?",
      a: "Laundry, ironing and linen are priced per item, with GST already included, and carpets and curtains by the kilogram. Standard delivery is free, and your first order in the app is 50% off.",
    },
    pickup: {
      q: "How does laundry pickup and delivery work in Kochi?",
      a: "You pick a time slot in the iWash app, our driver collects the bag from your door, and we bring it back finished. You do not need to visit a shop or wait in for longer than your slot.",
    },
    areas: {
      q: "Which areas of Kochi do you pick up from?",
      a: "We pick up from Kakkanad, Infopark, Palarivattom, Pukkattupady and Aluva. If your area is not on this list, call or message us before you book and we will tell you whether we can reach you.",
    },
    facility: {
      q: "Where is the iWash laundry facility?",
      a: "Our laundry is our own facility inside the Cochin Special Economic Zone in Kakkanad, a few minutes from Infopark and the Civil Station. Your clothes are washed here, not sent across town to someone else.",
    },
    turnaround: {
      q: "How long does laundry take?",
      a: `Standard delivery takes 2 days and is free. ${paid ? `If you need it sooner, ${paid}.` : "Faster delivery options are listed in the app."}`,
    },
    ironing: {
      q: "Can I book only ironing near me?",
      a: "Yes, you can book ironing on its own, and our driver collects and returns it the same way as a laundry order. Shirts, trousers, kurtas and sarees are steam pressed, priced per item.",
    },
    dryClean: {
      q: "Do you do dry cleaning in Kochi?",
      a: `Yes, we dry clean suits and occasion wear, and we collect and return them from your door like any other order. Dry cleaning is priced by quote, so call ${phone} before you book.`,
    },
    missing: {
      q: "What happens if a piece of clothing goes missing?",
      a: `We inspect every item before washing and bill only for the items we actually received, so what came in is on record from the start. If something looks wrong with your order, call us on ${phone} and we will look into it with you.`,
    },
    nearMe: {
      q: "Is there a laundry service near me in Kochi?",
      a: `If you live or work in ${areaSentence}, yes: iWash collects from your door, so there is no laundry shop to find or travel to. It works the same for homes, flats, hostels and offices across Kochi and Ernakulam.`,
    },
    why: {
      q: "Why book iWash instead of a laundry shop?",
      a: "iWash brings everything to one app booking, collects it from your door and brings it back, so there is no shop to visit. The washing happens in our own facility in Kakkanad, and every price includes GST.",
    },
  };
}

const faqKeys = ["nearMe", "turnaround", "ironing", "dryClean", "missing", "why"] as const;

function structuredData(list: PriceList | null) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Laundry service in Kochi", item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Laundry service in Kochi",
      serviceType: "Laundry, ironing and dry cleaning with pickup and delivery",
      description,
      url: pageUrl,
      // The business itself is declared once in the root layout.
      provider: { "@id": `${site.url}/#business` },
      areaServed: [
        { "@type": "City", name: site.city },
        ...site.areas.map((a) => ({ "@type": "Place", name: `${a.name}, ${site.city}` })),
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "iWash services",
        url: `${site.url}/prices`,
        itemListElement: [...cards.map((c) => c.slug), ...moreSlugs].flatMap((slug) => {
          const s = getServicePage(slug);
          return s
            ? [{ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.description, url: `${site.url}/services/${slug}` } }]
            : [];
        }),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: Object.values(capsules(list)).map((c) => ({
        "@type": "Question",
        name: c.q,
        acceptedAnswer: { "@type": "Answer", text: c.a },
      })),
    },
  ];
}

function Tick() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5 shrink-0 text-iwash-primary" fill="currentColor">
      <path d="M10 0a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm5 7.7-5.8 6a1 1 0 0 1-1.5 0L5 10.9l1.5-1.4 2 2 5-5.2L15 7.7Z" />
    </svg>
  );
}

export default async function LaundryServiceKochiPage() {
  const list = await getPriceList();
  const qa = capsules(list);
  const whatsApp = whatsappHref();

  const shirtWash = priceOf(list, "Shirt", "wash-fold");
  const shirtIron = priceOf(list, "Shirt", "ironing-only");
  const facts = [
    { value: "Free", label: "Standard delivery, back in 2 days" },
    ...(shirtWash ? [{ value: shirtWash, label: "Shirt, washed and folded" }] : []),
    ...(shirtIron ? [{ value: shirtIron, label: "Shirt, ironing only" }] : []),
    { value: String(site.areas.length), label: "Kochi areas we collect from" },
  ];

  const rows = popular.flatMap((name) => {
    const wash = priceOf(list, name, "wash-fold");
    const iron = priceOf(list, name, "ironing-only");
    return wash || iron ? [{ name, wash, iron }] : [];
  });

  // Stock photos, none repeated by the service cards below.
  const hero = {
    main: getServicePage("wash-and-fold")!.photos[2],
    top: getServicePage("bath-linen")!.photos[0],
    bottom: getServicePage("ironing")!.photos[1],
  };

  return (
    <div style={{ "--accent": "var(--color-iwash-primary)" } as CSSProperties}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(list)).replace(/</g, "\\u003c") }}
      />
      <ScrollProgress />

      {/* Hero: plain server HTML, so the headline and photo paint without waiting for scripts. */}
      <section aria-labelledby="kochi-title" className="relative overflow-hidden bg-linear-to-b from-iwash-border via-iwash-border/40 to-white">
        <Bubbles />
        <div className={`relative z-10 grid grid-cols-[minmax(0,1fr)] items-center gap-12 pb-28 pt-[calc(var(--header-h)+1.5rem)] md:pb-36 lg:grid-cols-[1.1fr_0.9fr] ${shell}`}>
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-iwash-ink-soft">
                <li>
                  <Link href="/" className="hover:text-iwash-primary">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-iwash-neutral">
                  Laundry service in Kochi
                </li>
              </ol>
            </nav>
            <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-iwash-neutral px-4 py-2 text-sm font-bold text-white">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-iwash-secondary" />
              {site.offer.badge} your first order in the app
            </p>
            <h1 id="kochi-title" className="display mt-5 text-[clamp(2.6rem,5.4vw,5.2rem)] leading-[0.98] text-iwash-neutral">
              Laundry Pickup &amp; Delivery Service in{" "}
              <span className="bg-linear-to-r from-iwash-primary to-iwash-secondary bg-clip-text text-transparent">Kochi</span>
            </h1>
            <p className="lede mt-6 max-w-xl">
              iWash is a laundry app for Kochi (Cochin) and Ernakulam: we wash, iron and dry clean everything in one order at
              our own facility in Kakkanad. Book online, hand over the bag, and standard delivery brings it back free in 2 days.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href={site.app.href} size="lg">
                Book a pickup
              </ButtonLink>
              {whatsApp ? (
                <ButtonLink href={whatsApp} variant="secondary" size="lg">
                  WhatsApp us
                </ButtonLink>
              ) : null}
              <ButtonLink href={phoneHref} variant="ghost" size="lg">
                Call {phone}
              </ButtonLink>
            </div>
            <ul className="mt-8 flex flex-col gap-3 text-sm font-semibold text-iwash-neutral sm:flex-row sm:flex-wrap sm:gap-x-6">
              {["Our own facility in Kochi", "Every item inspected first", "Prices include GST"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Tick />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative grid h-[26rem] grid-cols-5 grid-rows-2 gap-3 md:h-[36rem] md:gap-4">
            <div className="relative col-span-3 row-span-2 overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-35px_rgba(2,132,199,0.6)]">
              <Image src={hero.main.src!} alt={hero.main.alt} fill preload fetchPriority="high" sizes="(min-width: 1024px) 28vw, 58vw" className="object-cover" />
            </div>
            {[hero.top, hero.bottom].map((p) => (
              <div key={p.id} className="relative col-span-2 overflow-hidden rounded-[1.5rem]">
                <Image src={p.src!} alt={p.alt} fill sizes="(min-width: 1024px) 18vw, 38vw" className="object-cover" />
              </div>
            ))}
            <p className="chip-bob absolute -bottom-4 -left-2 rounded-2xl bg-white px-5 py-3 shadow-xl ring-1 ring-iwash-neutral/10 md:-left-8" style={{ "--dur": "6s" } as CSSProperties}>
              <span className="block text-xs font-bold uppercase tracking-[0.14em] text-iwash-primary">Doorstep pickup</span>
              <span className="block text-sm font-extrabold text-iwash-neutral">You choose the time slot</span>
            </p>
          </div>
        </div>
      </section>

      {/* Key facts, overlapping the hero */}
      <div className={`relative z-20 -mt-16 md:-mt-20 ${shell}`}>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] bg-iwash-border shadow-[0_30px_60px_-35px_rgba(15,23,42,0.45)] ring-1 ring-iwash-border lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end bg-white p-5 md:p-7">
              <dt className="mt-1 text-sm font-semibold text-iwash-ink-soft">{f.label}</dt>
              <dd className="display text-[clamp(2rem,3.6vw,3.2rem)] text-iwash-primary">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Services */}
      <section aria-labelledby="k-send" className="py-20 md:py-28">
        <div className={shell}>
          <Reveal>
            <p className="eyebrow">Services</p>
            <h2 id="k-send" className={`${heading} mt-3 max-w-3xl`}>
              {qa.send.q}
            </h2>
            <p className={answer}>{qa.send.a}</p>
          </Reveal>

          <Reveal stagger viewport={{ once: true, amount: 0.05 }} className="mt-10 grid auto-rows-[11rem] grid-cols-2 gap-3 md:auto-rows-[15rem] md:grid-cols-4 md:gap-4">
            {cards.map((card) => {
              const service = getServicePage(card.slug)!;
              const price = card.sample ? priceOf(list, card.sample.item, card.sample.service) : null;
              const tag = card.note ?? (price ? `${card.sample!.label} ${price}` : null);
              return (
                <RevealItem key={card.slug} className={`motion-reset ${card.span}`}>
                  <Link href={`/services/${card.slug}`} className="group relative block h-full overflow-hidden rounded-3xl">
                    <Image
                      src={service.photos[0].src!}
                      alt=""
                      fill
                      sizes={card.span ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                      className="object-cover transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-105"
                      style={{ objectPosition: service.photos[0].focal }}
                    />
                    <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-iwash-neutral/90 via-iwash-neutral/25 to-transparent" />
                    {tag ? (
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-extrabold text-iwash-neutral md:left-4 md:top-4">
                        {tag}
                      </span>
                    ) : null}
                    <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white">
                      <h3 className="text-lg font-extrabold leading-tight tracking-tight md:text-2xl">{service.name}</h3>
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-iwash-neutral transition-colors duration-300 group-hover:bg-iwash-primary group-hover:text-white"
                      >
                        &rarr;
                      </span>
                    </span>
                  </Link>
                </RevealItem>
              );
            })}
          </Reveal>

          <ul className="mt-6 flex flex-wrap items-center gap-3">
            <li className="text-sm font-semibold text-iwash-ink-soft">Also:</li>
            {moreSlugs.map((slug) => (
              <li key={slug}>
                <Link href={`/services/${slug}`} className="inline-flex rounded-full bg-iwash-border px-4 py-2 text-sm font-bold text-iwash-neutral transition-colors hover:bg-iwash-primary hover:text-white">
                  {getServicePage(slug)!.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WordBand words={site.areas.map((a) => a.name)} />

      {/* Prices */}
      <section id="prices" aria-labelledby="k-cost" className="scroll-mt-20 bg-iwash-surface py-20 md:py-28">
        <div className={shell}>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow">Prices</p>
              <h2 id="k-cost" className={`${heading} mt-3`}>
                {qa.cost.q}
              </h2>
              <p className={answer}>{qa.cost.a}</p>
              {list?.delivery.length ? (
                <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                  {list.delivery.map((d) => (
                    <li key={d.name} className={`rounded-3xl p-5 ${d.price === 0 ? "bg-iwash-primary text-white" : "bg-white ring-1 ring-iwash-border"}`}>
                      <p className="display text-3xl">{d.price === 0 ? "Free" : formatRupees(d.price)}</p>
                      <p className={`mt-2 text-sm font-semibold ${d.price === 0 ? "text-white" : "text-iwash-ink-soft"}`}>{d.name}</p>
                    </li>
                  ))}
                </ul>
              ) : null}
              <p className="mt-6 text-sm leading-relaxed text-iwash-ink-soft">
                Your bill is based on the items we receive and check. Dry cleaning is quoted by phone.{" "}
                <Link href="/prices" className={link}>
                  See all laundry prices
                </Link>
                .
              </p>
            </Reveal>

            {rows.length ? (
              <Reveal delay={0.1} className="self-start overflow-x-auto rounded-[2rem] bg-white p-3 shadow-[0_30px_60px_-40px_rgba(2,132,199,0.7)] ring-1 ring-iwash-border md:p-5">
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">Popular laundry and ironing prices in Kochi, including GST</caption>
                  <thead className="text-xs uppercase tracking-[0.12em] text-iwash-ink-soft">
                    <tr>
                      <th scope="col" className="px-3 py-3 font-semibold">Item</th>
                      <th scope="col" className="px-3 py-3 text-right font-semibold">Wash &amp; fold</th>
                      <th scope="col" className="px-3 py-3 text-right font-semibold">Ironing</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-iwash-border tabular-nums">
                    {rows.map((r) => (
                      <tr key={r.name}>
                        <th scope="row" className="px-3 py-3.5 font-bold text-iwash-neutral">{r.name}</th>
                        <td className="px-3 py-3.5 text-right font-semibold text-iwash-neutral">{r.wash ?? "-"}</td>
                        <td className="px-3 py-3.5 text-right font-semibold text-iwash-neutral">{r.iron ?? "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
            ) : null}
          </div>

          {list ? (
            <div id="estimate" className="mt-16 scroll-mt-24 md:mt-20">
              <h3 className="display display-sm text-iwash-neutral">Estimate your order</h3>
              <div className="mt-6">
                <PriceEstimator list={list} bookingHref={site.app.href} bookingLabel={site.app.label} />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="k-pickup" className="relative overflow-hidden bg-linear-to-br from-iwash-neutral via-[#0b2a4a] to-iwash-primary py-20 text-white md:py-28">
        <Bubbles tone="dark" />
        <div className={`relative z-10 ${shell}`}>
          <Reveal>
            <h2 id="k-pickup" className="display display-md max-w-4xl">
              {qa.pickup.q}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{qa.pickup.a}</p>
          </Reveal>
          <Steps
            steps={[
              { title: "Book", text: "Choose your services and a pickup slot in the app." },
              { title: "Hand over", text: "Give the bag to the iWash driver at your door." },
              { title: "Care", text: "We inspect every item before washing, then wash, iron or dry clean it." },
              { title: "Delivered", text: "It comes back to your door: free in 2 days, or sooner with a paid option." },
            ]}
          />
          <div className="mt-10">
            <ButtonLink href={site.app.href} size="lg" variant="light">
              Book a pickup
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Areas */}
      <section aria-labelledby="k-areas" className="py-20 md:py-28">
        <div className={shell}>
          <Reveal>
            <p className="eyebrow">Where we collect</p>
            <h2 id="k-areas" className={`${heading} mt-3 max-w-3xl`}>
              {qa.areas.q}
            </h2>
            <p className={answer}>{qa.areas.a}</p>
            <p className={answer}>
              Looking for laundry near Kakkanad, Infopark, Edappally, Kaloor, Aluva or Kadavanthra? Every locality
              listed below is covered by doorstep laundry pickup and delivery, from Cochin to the Ernakulam
              suburbs.
            </p>
          </Reveal>

          <Reveal stagger viewport={{ once: true, amount: 0.1 }} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {site.areas.map((a) => {
              const places = locations[a.slug]?.localities ?? [];
              return (
                <RevealItem key={a.slug}>
                  <Link
                    href={`/locations/${a.slug}`}
                    className="group flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-iwash-neutral/10 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_50px_-32px_rgba(2,132,199,0.6)] md:p-7"
                  >
                    <h3 className="flex items-center justify-between gap-3 text-xl font-extrabold tracking-tight text-iwash-neutral">
                      Laundry in {a.name}
                      <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-iwash-border text-iwash-primary transition-colors group-hover:bg-iwash-primary group-hover:text-white">
                        &rarr;
                      </span>
                    </h3>
                    {places.length ? (
                      <p className="mt-3 text-sm leading-relaxed text-iwash-ink-soft">{places.join(" · ")}</p>
                    ) : null}
                  </Link>
                </RevealItem>
              );
            })}
            <RevealItem>
              <div className="flex h-full flex-col justify-between gap-5 rounded-3xl bg-iwash-primary p-6 text-white md:p-7">
                <h3 className="text-xl font-extrabold tracking-tight">Not on the list? Ask us.</h3>
                <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold">
                  <a href={phoneHref} className="underline underline-offset-4">
                    Call {phone}
                  </a>
                  {whatsApp ? (
                    <a href={whatsApp} className="underline underline-offset-4">
                      WhatsApp us
                    </a>
                  ) : null}
                </p>
              </div>
            </RevealItem>
          </Reveal>
        </div>
      </section>

      {/* Facility */}
      <section aria-labelledby="k-facility" className="bg-iwash-surface py-20 md:py-28">
        <div className={`grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-2 lg:gap-16 ${shell}`}>
          <ParallaxImage photo={photos.facility} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 92vw" className="overflow-hidden rounded-[2rem]" />
          <div>
            <p className="eyebrow">Our own facility</p>
            <h2 id="k-facility" className={`${heading} mt-3`}>
              {qa.facility.q}
            </h2>
            <p className={answer}>{qa.facility.a}</p>
            <address className="mt-6 text-sm not-italic leading-relaxed text-iwash-ink-soft">
              <strong className="font-semibold text-iwash-neutral">{site.name}</strong>
              <br />
              {fullAddress}
            </address>
            <p className="mt-4">
              <a href={mapsHref} target="_blank" rel="noopener noreferrer" className={link}>
                Get directions on Google Maps &rarr;
              </a>
            </p>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* More questions */}
      <section aria-labelledby="k-faq" className="py-20 md:py-28">
        <div className={`grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[1fr_1.6fr] ${shell}`}>
          <div>
            <h2 id="k-faq" className={heading}>
              More questions, answered
            </h2>
            <p className="mt-5 text-iwash-ink-soft">
              Anything else, call{" "}
              <a href={phoneHref} className={link}>
                {phone}
              </a>
              .
            </p>
          </div>
          <div className="space-y-3">
            {faqKeys.map((k, i) => (
              <details key={k} open={i === 0} className="group rounded-3xl bg-iwash-surface p-6 ring-1 ring-iwash-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-lg font-bold tracking-tight text-iwash-neutral">{qa[k].q}</h3>
                  <span aria-hidden="true" className="text-2xl text-iwash-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-iwash-ink-soft">{qa[k].a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Customer pages and guides */}
      <section aria-labelledby="k-more" className={`pb-16 ${shell}`}>
        <h2 id="k-more" className="display display-sm text-iwash-neutral">
          Laundry help for your situation
        </h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {audiences.map((a) => (
            <li key={a.slug}>
              <Link href={`/${a.slug}`} className="inline-flex rounded-full bg-iwash-border px-5 py-2.5 text-sm font-bold text-iwash-neutral hover:bg-iwash-primary hover:text-white">
                {a.heading}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-6 space-y-2">
          {["laundry-service-cost-kochi", "how-laundry-pickup-and-delivery-works-kochi", "choose-a-laundry-service-kochi"].map((slug) => (
            <li key={slug}>
              <Link href={`/blog/${slug}`} className={link}>
                {getArticle(slug)!.title}
              </Link>
            </li>
          ))}
        </ul>
        <p lang="ml" className="mt-6 max-w-2xl leading-relaxed text-iwash-ink-soft">
          കൊച്ചിയിൽ തുണി അലക്കി ഇസ്തിരിയിട്ട് വീട്ടിൽ എത്തിക്കുന്ന ലോൺഡ്രി സർവീസ്. ബുക്ക് ചെയ്യാൻ iWash ആപ്പ് ഉപയോഗിക്കുക, അല്ലെങ്കിൽ {phone} എന്ന നമ്പറിൽ വിളിക്കുക.
        </p>
      </section>

      <section aria-labelledby="k-near" className={`pb-16 ${shell}`}>
        <h2 id="k-near" className="display display-sm text-iwash-neutral">
          Laundry near me in Kochi
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-iwash-ink-soft">
          Kochi, also called Cochin, is spread across Ernakulam district, from Aluva in the north to Infopark and
          Kakkanad in the east. iWash is a laundry pickup and delivery service for that whole belt: book in the app
          and the bag is collected from your door, cleaned at our own facility in the Cochin Special Economic Zone and
          brought back. Prefer to read around first? These sources describe the places we serve.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {kochiPhotos.map((p) => (
            <figure key={p.src}>
              <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-iwash-border">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 45vw, 92vw" className="object-cover" style={{ objectPosition: p.focal }} />
              </div>
            </figure>
          ))}
        </div>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {kochiSources.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Closing call to action */}
      <section aria-labelledby="kochi-cta" className="px-3 pb-10 md:px-6 md:pb-16">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-linear-to-br from-iwash-neutral via-[#0b2a4a] to-iwash-primary px-6 py-14 text-white md:px-14 md:py-20">
          <Bubbles tone="dark" />
          <div className="relative z-10 grid gap-8 md:grid-cols-2 md:items-end md:gap-10">
            <h2 id="kochi-cta" className="display display-md">
              Book your first pickup: {site.offer.badge} in the app.
            </h2>
            <div>
              <p className="max-w-md text-lg leading-relaxed text-white/80">
                Download the iWash app, choose a time slot and we collect from your door.
              </p>
              <StoreBadges className="mt-6" />
              <p className="mt-6 text-sm text-white/80">
                Prefer to talk first? Call{" "}
                <a href={phoneHref} className="font-semibold text-white underline-offset-4 hover:underline">
                  {phone}
                </a>
                {whatsApp ? (
                  <>
                    {" "}or{" "}
                    <a href={whatsApp} className="font-semibold text-white underline-offset-4 hover:underline">
                      message us on WhatsApp
                    </a>
                  </>
                ) : null}
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <ServiceDock name="Laundry in Kochi" quote={false} />
    </div>
  );
}
