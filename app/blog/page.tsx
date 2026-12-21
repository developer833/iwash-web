import Link from "next/link";
import { articles } from "@/lib/articles";
import { audiences } from "@/lib/audiences";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { PageIntro } from "@/components/site/PageIntro";
import { breadcrumbLd, JsonLd } from "@/components/site/Prose";

export const metadata = pageMetadata({
  title: "Laundry guides for Kochi",
  description: "Practical guides on laundry costs, pickup and delivery, monsoon drying, fabric care and booking in Kochi, from iWash.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["Home", site.url], ["Laundry guides", `${site.url}/blog`]])} />
      <PageIntro eyebrow="Guides" title="Laundry guides">
        <p>
          Straight answers about cost, care and pickup. When you are ready, see our{" "}
          <Link href="/laundry-service-kochi" className="font-semibold text-iwash-primary underline underline-offset-4">
            laundry service in Kochi
          </Link>
          .
        </p>
      </PageIntro>
      <div className="mx-auto max-w-[1680px] px-5 pb-24 md:px-10">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/blog/${a.slug}`} className="block h-full rounded-3xl bg-white p-7 ring-1 ring-iwash-neutral/10 transition-shadow hover:shadow-[0_28px_50px_-32px_rgba(2,132,199,0.6)]">
                <h2 className="text-xl font-extrabold tracking-tight text-iwash-neutral">{a.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-iwash-ink-soft">{a.description}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-12 flex flex-wrap gap-x-5 gap-y-2 text-sm text-iwash-ink-soft">
          Laundry for:
          {audiences.map((a) => (
            <Link key={a.slug} href={`/${a.slug}`} className="font-semibold text-iwash-primary underline underline-offset-4">
              {a.name}
            </Link>
          ))}
        </p>
      </div>
    </>
  );
}
