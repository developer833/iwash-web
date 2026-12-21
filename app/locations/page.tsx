import Link from "next/link";
import { locations } from "@/lib/locations";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { PageIntro } from "@/components/site/PageIntro";
import { breadcrumbLd, JsonLd } from "@/components/site/Prose";

export const metadata = pageMetadata({
  title: "Laundry pickup areas in Kochi",
  description: "Where iWash collects laundry in Kochi: Kakkanad, Infopark, Palarivattom, Aluva, Pukkattupady and nearby localities.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["Home", site.url], ["Locations", `${site.url}/locations`]])} />
      <PageIntro eyebrow="Service areas" title="Laundry pickup areas in Kochi">
        <p>
          Choose your area for local details, or read about our{" "}
          <Link href="/laundry-service-kochi" className="font-semibold text-iwash-primary underline underline-offset-4">
            Kochi-wide laundry service
          </Link>
          . Elsewhere in {site.region}? Ask us before booking.
        </p>
      </PageIntro>
      <div className="mx-auto max-w-[1680px] px-5 pb-24 md:px-10">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {site.areas.map((a) => (
            <li key={a.slug} className="rounded-3xl bg-white p-7 ring-1 ring-iwash-neutral/10">
              <h2 className="text-xl font-extrabold tracking-tight">
                <Link href={`/locations/${a.slug}`} className="text-iwash-primary underline-offset-4 hover:underline">
                  Laundry service in {a.name}
                </Link>
              </h2>
              <p className="mt-3 leading-relaxed text-iwash-ink-soft">{a.blurb}</p>
              <p className="mt-3 text-sm leading-relaxed text-iwash-ink-soft">{locations[a.slug]?.localities.join(" · ")}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={site.app.href} size="lg">
            Book a pickup
          </ButtonLink>
          <ButtonLink href={site.contact.phoneHref} variant="secondary" size="lg">
            Call {site.contact.phone}
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
