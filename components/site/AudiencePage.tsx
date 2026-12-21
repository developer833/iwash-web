import Link from "next/link";
import { getArticle } from "@/lib/articles";
import { audiences, type Audience } from "@/lib/audiences";
import { pageMetadata } from "@/lib/metadata";
import { getServicePage } from "@/lib/servicePages";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { breadcrumbLd, Crumbs, JsonLd } from "@/components/site/Prose";
import { whatsappHref } from "@/components/site/WhatsAppButton";

export const audienceMetadata = (a: Audience) => pageMetadata({ title: a.title, description: a.description, path: `/${a.slug}` });

const h2 = "display display-sm text-iwash-neutral";
const chip = "inline-flex rounded-full bg-iwash-border px-4 py-2 text-sm font-bold text-iwash-neutral transition-colors hover:bg-iwash-primary hover:text-white";

export function AudiencePage({ audience: a }: { audience: Audience }) {
  const url = `${site.url}/${a.slug}`;
  const chat = whatsappHref(a.enquiry);

  return (
    <div className="mx-auto max-w-[1200px] space-y-16 px-5 pb-24 pt-[calc(var(--header-h)+2rem)] md:space-y-24 md:px-10">
      <JsonLd data={breadcrumbLd([["Home", site.url], [a.heading, url]])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: a.heading,
          description: a.description,
          url,
          provider: { "@id": `${site.url}/#business` },
          areaServed: { "@type": "City", name: site.city },
        }}
      />

      <header>
        <Crumbs items={[{ label: "Home", href: "/" }, { label: a.name }]} />
        <h1 className="display display-md mt-8 max-w-3xl text-iwash-neutral">{a.heading}</h1>
        <p className="lede mt-5 max-w-2xl">{a.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={site.app.href} size="lg">
            Book a pickup
          </ButtonLink>
          {chat ? (
            <ButtonLink href={chat} variant="secondary" size="lg">
              WhatsApp us
            </ButtonLink>
          ) : null}
          <ButtonLink href={site.contact.phoneHref} variant="ghost" size="lg">
            Call {site.contact.phone}
          </ButtonLink>
        </div>
      </header>

      <ul className="grid gap-4 md:grid-cols-3">
        {a.needs.map((n) => (
          <li key={n.title} className="rounded-3xl bg-iwash-surface p-7 ring-1 ring-iwash-border">
            <h2 className="text-xl font-extrabold tracking-tight text-iwash-neutral">{n.title}</h2>
            <p className="mt-3 leading-relaxed text-iwash-ink-soft">{n.text}</p>
          </li>
        ))}
      </ul>

      <section className="grid gap-8 md:grid-cols-2">
        <div>
          <h2 className={h2}>How pickup works</h2>
          <ol className="mt-5 space-y-3">
            {site.steps.map((s, i) => (
              <li key={s.id} className="text-iwash-ink-soft">
                <strong className="text-iwash-neutral">
                  {i + 1}. {s.title}.
                </strong>{" "}
                {s.text}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className={h2}>Pricing</h2>
          <p className="mt-5 leading-relaxed text-iwash-ink-soft">{a.pricing}</p>
          <p className="mt-5 flex flex-wrap gap-3">
            <Link href="/prices" className={chip}>
              Laundry price list
            </Link>
            <Link href="/prices#estimate" className={chip}>
              Get an estimate
            </Link>
          </p>
        </div>
      </section>

      <section>
        <h2 className={h2}>Useful services</h2>
        <p className="mt-5 flex flex-wrap gap-3">
          {a.services.map((slug) => (
            <Link key={slug} href={`/services/${slug}`} className={chip}>
              {getServicePage(slug)!.name}
            </Link>
          ))}
          <Link href="/laundry-service-kochi" className={chip}>
            Laundry service in Kochi
          </Link>
          <Link href="/locations" className={chip}>
            Pickup areas
          </Link>
        </p>
        <ul className="mt-6 space-y-2">
          {a.guides.map((slug) => (
            <li key={slug}>
              <Link href={`/blog/${slug}`} className="font-semibold text-iwash-primary underline-offset-4 hover:underline">
                {getArticle(slug)!.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className={h2}>Questions</h2>
        <dl className="mt-5 divide-y divide-iwash-border border-y border-iwash-border">
          {a.faqs.map((f) => (
            <div key={f.q} className="py-5">
              <dt className="font-bold text-iwash-neutral">{f.q}</dt>
              <dd className="mt-2 leading-relaxed text-iwash-ink-soft">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="rounded-[2rem] bg-iwash-neutral px-6 py-12 text-white md:px-12">
        <h2 className="display display-sm">Book through the app</h2>
        <StoreBadges className="mt-6" />
        <p className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/80">
          Also for:
          {audiences
            .filter((o) => o.slug !== a.slug)
            .map((o) => (
              <Link key={o.slug} href={`/${o.slug}`} className="font-semibold text-white underline underline-offset-4">
                {o.name}
              </Link>
            ))}
        </p>
      </section>
    </div>
  );
}
