import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/lib/articles";
import { pageMetadata, shareImages } from "@/lib/metadata";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { breadcrumbLd, Crumbs, JsonLd, Prose } from "@/components/site/Prose";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return pageMetadata({ title: article.title, description: article.description, path: `/blog/${article.slug}` });
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const url = `${site.url}/blog/${article.slug}`;
  const business = { "@type": "Organization", "@id": `${site.url}/#business`, name: site.name, url: site.url };

  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-[calc(var(--header-h)+2rem)]">
      <JsonLd data={breadcrumbLd([["Home", site.url], ["Laundry guides", `${site.url}/blog`], [article.title, url]])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          datePublished: article.date,
          dateModified: article.date,
          mainEntityOfPage: url,
          image: `${site.url}${shareImages.default.url}`,
          author: business,
          publisher: business,
        }}
      />
      <Crumbs items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/blog" }, { label: article.title }]} />
      <h1 className="display display-sm mt-8 text-iwash-neutral">{article.title}</h1>
      <p className="mt-3 text-sm text-iwash-ink-soft">
        By {site.name} · <time dateTime={article.date}>{new Date(article.date).toLocaleDateString("en-IN", { dateStyle: "long", timeZone: "UTC" })}</time>
      </p>

      {article.sections.map((s) => (
        <section key={s.h} className="mt-10">
          <h2 className="text-2xl font-extrabold tracking-tight text-iwash-neutral">{s.h}</h2>
          {s.p.map((p) => (
            <p key={p} className="mt-4 leading-relaxed text-iwash-ink-soft">
              <Prose text={p} />
            </p>
          ))}
          {s.list ? (
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-iwash-ink-soft">
              {s.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      <aside className="mt-12 rounded-3xl bg-iwash-surface p-7 ring-1 ring-iwash-border">
        <p className="text-lg font-extrabold text-iwash-neutral">Laundry collected from your door in Kochi</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <ButtonLink href={site.app.href}>Book a pickup</ButtonLink>
          <ButtonLink href="/prices" variant="secondary">
            See laundry prices
          </ButtonLink>
        </div>
      </aside>

      <nav aria-label="Related guides" className="mt-12">
        <h2 className="text-xl font-extrabold tracking-tight text-iwash-neutral">Read next</h2>
        <ul className="mt-4 space-y-2">
          {article.related.map((slug) => (
            <li key={slug}>
              <Link href={`/blog/${slug}`} className="font-semibold text-iwash-primary underline-offset-4 hover:underline">
                {getArticle(slug)!.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
