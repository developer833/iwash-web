import Link from "next/link";
import { formatRupees } from "@/lib/format";
import { getPriceList, type PriceItem, type PriceList } from "@/lib/pricing";
import type { PriceRule } from "@/lib/servicePages";
import { site } from "@/lib/site";

type Row = { name: string; values: string[] };

const money = (item: PriceItem, price: number) => `${formatRupees(price)}${item.perKg ? " per kg" : ""}`;

function rowsFor(list: PriceList, rule: PriceRule): Row[] {
  if (rule.kind === "quote") return [];
  if (rule.kind === "delivery") {
    return list.delivery.map((d) => ({ name: d.name, values: [d.price === 0 ? "Free" : formatRupees(d.price)] }));
  }

  const all = list.categories.flatMap((c) => c.items.map((item) => ({ item, category: c.name })));
  const picked =
    rule.kind === "category"
      ? all.filter((x) => x.category === rule.category || rule.extra?.includes(x.item.name))
      : rule.kind === "names"
        ? rule.names.flatMap((name) => all.filter((x) => x.item.name === name).slice(0, 1))
        : all.filter((x) => new RegExp(`\\b(${rule.pattern})`, "i").test(x.item.name));

  return picked.flatMap(({ item }) => {
    const prices = rule.kind === "names" ? item.prices.filter((p) => p.serviceType === rule.service) : item.prices;
    if (prices.length === 0) return [];
    return [{ name: item.name, values: prices.map((p) => (rule.kind === "names" ? money(item, p.price) : `${p.label} ${money(item, p.price)}`)) }];
  });
}

/** Current prices for one service, read from the same list as /prices. */
export async function ServicePrices({ name, rule }: { name: string; rule: PriceRule }) {
  const list = rule.kind === "quote" ? null : await getPriceList();
  const rows = list ? rowsFor(list, rule) : [];
  const link = "font-semibold text-[var(--accent)] underline underline-offset-4";

  return (
    <section id="prices" aria-labelledby="price-heading" className="scroll-mt-24 bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 md:grid-cols-[1fr_1.6fr] md:px-10">
        <div>
          <h2 id="price-heading" className="display display-md text-iwash-neutral">
            {rows.length ? "What it costs" : "Get a price"}
          </h2>
          <p className="mt-4 leading-relaxed text-iwash-ink-soft">
            {rows.length
              ? rule.kind === "delivery"
                ? "Delivery options, as listed on our price page."
                : "Every price includes GST. Your bill is based on the items we receive."
              : `Call us about ${name.toLowerCase()} and we will give you the price before pickup.`}
          </p>
          <p className="mt-4">
            <Link href="/prices" className={link}>
              Full price list
            </Link>
          </p>
        </div>

        {rows.length ? (
          <ul className="divide-y divide-iwash-border border-y border-iwash-border">
            {rows.map((row) => (
              <li key={row.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                <span className="font-semibold text-iwash-neutral">{row.name}</span>
                <span className="flex flex-wrap gap-x-5 text-sm font-bold tabular-nums text-iwash-neutral">
                  {row.values.map((v) => (
                    <span key={v}>{v}</span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="self-start rounded-[2rem] bg-[var(--tint)] p-8">
            <a href={site.contact.phoneHref} className="display display-sm text-[var(--accent)]">
              {site.contact.phone}
            </a>
            <p className="mt-3 text-iwash-ink-soft">
              Or email{" "}
              <a href={`mailto:${site.contact.email}`} className={link}>
                {site.contact.email}
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
