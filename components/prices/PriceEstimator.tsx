"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { formatRupees } from "@/lib/format";
import type { PriceCategory, PriceItem } from "@/lib/pricing";
import { site } from "@/lib/site";
import { track } from "@/components/site/Analytics";

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Common things first. Matched by name, so it follows whatever the live price list calls them. */
const POPULAR = ["shirt", "t-shirt", "pants", "jeans", "churidar top", "saree", "bedsheet (double)", "bath towel", "normal blanket", "shoes"];

function popularItems(items: PriceItem[]) {
  const picked: PriceItem[] = [];
  for (const word of POPULAR) {
    const hit = items.find((i) => i.name.toLowerCase() === word && !picked.includes(i));
    if (hit) picked.push(hit);
    if (picked.length === 8) break;
  }
  return picked.length >= 4 ? picked : items.slice(0, 8);
}

const key = (id: string, service: string) => `${id}|${service}`;

/**
 * Quick estimate from the live price list.
 *
 * One tap adds an item, a stepper changes the count and the total updates at
 * once. Prices include GST; delivery and add-ons are not included, and the
 * bill is based on the items actually received.
 */
export function PriceEstimator({ categories, bookingHref, bookingLabel }: { categories: PriceCategory[]; bookingHref: string; bookingLabel: string }) {
  const uid = useId();
  const items = useMemo(() => categories.flatMap((c) => c.items).filter((i) => i.prices.length > 0), [categories]);
  const popular = useMemo(() => popularItems(items), [items]);
  const services = useMemo(() => {
    const seen = new Map<string, string>();
    for (const i of items) for (const p of i.prices) if (!seen.has(p.serviceType)) seen.set(p.serviceType, p.label);
    return [...seen].map(([id, label]) => ({ id, label }));
  }, [items]);

  const [service, setService] = useState(services[0]?.id ?? "");
  const [tab, setTab] = useState("popular");
  const [query, setQuery] = useState("");
  const [qty, setQty] = useState<Record<string, number>>({});

  const q = query.trim().toLowerCase();
  const shown = q
    ? items.filter((i) => i.name.toLowerCase().includes(q))
    : tab === "popular"
      ? popular
      : (categories.find((c) => c.id === tab)?.items ?? []).filter((i) => i.prices.length > 0);

  const lines = useMemo(() => {
    const out: { id: string; name: string; label: string; perKg: boolean; quantity: number; unit: number }[] = [];
    for (const item of items) {
      for (const p of item.prices) {
        const n = qty[key(item.id, p.serviceType)] ?? 0;
        if (n > 0) out.push({ id: key(item.id, p.serviceType), name: item.name, label: p.label, perKg: item.perKg, quantity: n, unit: p.price });
      }
    }
    return out;
  }, [items, qty]);

  const total = round2(lines.reduce((sum, l) => sum + l.unit * l.quantity, 0));
  const count = lines.length;
  const hasKg = lines.some((l) => l.perKg);

  function change(item: PriceItem, delta: number) {
    const k = key(item.id, service);
    const step = item.perKg ? 0.5 : 1;
    const now = qty[k] ?? 0;
    const next = Math.min(item.perKg ? 100 : 200, Math.max(0, round2(now + delta * step)));
    if (now === 0 && next > 0) {
      track("price_estimator_add", { item: item.name, button_id: "add_item", button_location: "price_estimator" });
    }
    setQty((prev) => {
      const copy = { ...prev };
      if (next === 0) delete copy[k];
      else copy[k] = next;
      return copy;
    });
  }

  const chip = (on: boolean) =>
    `shrink-0 rounded-full px-4 py-2 text-sm font-bold transition-colors ${
      on ? "bg-iwash-neutral text-white" : "bg-iwash-border/60 text-iwash-neutral hover:bg-iwash-border"
    }`;

  return (
    <div data-click-location="price_estimator" className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-start lg:gap-8">
      <div className="rounded-[2rem] bg-white p-5 shadow-[0_40px_90px_-50px_rgba(2,132,199,0.55)] ring-1 ring-iwash-neutral/10 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-extrabold tracking-tight text-iwash-neutral">Tap to add, see your total</h3>
            <p className="mt-1 text-sm text-iwash-ink-soft">Live prices, GST included. No sign-up.</p>
          </div>
          {services.length > 1 ? (
            <div role="radiogroup" aria-label="Service" className="inline-flex rounded-full bg-iwash-border/60 p-1">
              {services.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  data-click-id={`estimate_${s.id}`}
                  role="radio"
                  aria-checked={service === s.id}
                  onClick={() => setService(s.id)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                    service === s.id ? "bg-iwash-primary text-white shadow" : "text-iwash-neutral hover:text-iwash-primary"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-5">
          <label htmlFor={`${uid}-q`} className="sr-only">
            Search items
          </label>
          <input
            id={`${uid}-q`}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search an item, e.g. saree or jeans"
            className="h-12 w-full rounded-2xl border border-iwash-neutral/15 bg-white px-4 text-base text-iwash-neutral placeholder:text-slate-400 focus:border-iwash-primary focus:outline-none focus:ring-4 focus:ring-iwash-primary/15"
          />
        </div>

        {!q ? (
          <div role="tablist" aria-label="Item groups" className="-mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
            <button type="button" data-click-id="estimate_popular_items" role="tab" aria-selected={tab === "popular"} onClick={() => setTab("popular")} className={chip(tab === "popular")}>
              Popular
            </button>
            {categories
              .filter((c) => c.items.some((i) => i.prices.length > 0))
              .map((c) => (
                <button key={c.id} type="button" data-click-id={`estimate_category_${c.id}`} role="tab" aria-selected={tab === c.id} onClick={() => setTab(c.id)} className={chip(tab === c.id)}>
                  {c.name}
                </button>
              ))}
          </div>
        ) : null}

        <ul className="mt-4 divide-y divide-iwash-border">
          {shown.length === 0 ? (
            <li className="py-8 text-center text-sm text-iwash-ink-soft">
              Nothing matches &ldquo;{query}&rdquo;. For anything not listed, call us on{" "}
              <a href={site.contact.phoneHref} className="font-semibold text-iwash-primary">
                {site.contact.phone}
              </a>
              .
            </li>
          ) : null}
          {shown.map((item) => {
            const price = item.prices.find((p) => p.serviceType === service);
            const n = qty[key(item.id, service)] ?? 0;
            return (
              <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-iwash-neutral">{item.name}</p>
                  <p className="text-sm tabular-nums text-iwash-ink-soft">
                    {price ? `${formatRupees(price.price)}${item.perKg ? " per kg" : ""}` : "Not offered for this service"}
                  </p>
                </div>
                {!price ? null : n === 0 ? (
                  <button
                    type="button"
                    onClick={() => change(item, 1)}
                    aria-label={`Add ${item.name}`}
                    className="h-11 min-w-24 rounded-full bg-iwash-primary/10 px-5 text-sm font-extrabold text-iwash-primary transition-colors hover:bg-iwash-primary hover:text-white active:scale-95"
                  >
                    Add
                  </button>
                ) : (
                  <div className="inline-flex h-11 items-center rounded-full bg-iwash-primary p-1 text-white">
                    <button type="button" data-click-id="decrease_item_quantity" onClick={() => change(item, -1)} aria-label={`Remove one ${item.name}`} className="flex h-9 w-9 items-center justify-center rounded-full text-xl font-bold hover:bg-white/20 active:scale-90">
                      &minus;
                    </button>
                    <span className="min-w-12 text-center font-display text-base font-extrabold tabular-nums" aria-live="polite">
                      {n}
                      {item.perKg ? " kg" : ""}
                    </span>
                    <button type="button" data-click-id="increase_item_quantity" onClick={() => change(item, 1)} aria-label={`Add one more ${item.name}`} className="flex h-9 w-9 items-center justify-center rounded-full text-xl font-bold hover:bg-white/20 active:scale-90">
                      +
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Total. On phones it stays in view while you add items. */}
      <div className="sticky bottom-3 z-10 mr-16 rounded-[1.75rem] lg:mr-0 bg-iwash-neutral p-5 text-white shadow-[0_30px_70px_-30px_rgba(2,40,80,0.9)] lg:top-28 lg:bottom-auto lg:p-7">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-white/70">
              Estimated total{count > 0 ? ` · ${count} ${count === 1 ? "item type" : "item types"}` : ""}
            </p>
            <p className="font-display text-4xl font-extrabold tabular-nums tracking-tight lg:text-5xl" aria-live="polite">
              {formatRupees(total)}
            </p>
          </div>
          <Link
            href={bookingHref}
            className="inline-flex h-12 shrink-0 items-center rounded-full bg-white px-6 text-sm font-bold text-iwash-neutral transition-colors hover:bg-iwash-secondary hover:text-white"
          >
            {bookingLabel}
          </Link>
        </div>

        {count > 0 ? (
          <>
            <ul className="mt-4 hidden max-h-56 space-y-1.5 overflow-y-auto border-t border-white/15 pt-4 text-sm lg:block">
              {lines.map((l) => (
                <li key={l.id} className="flex justify-between gap-3">
                  <span className="truncate text-white/85">
                    {l.quantity}
                    {l.perKg ? " kg" : " ×"} {l.name} <span className="text-white/50">({l.label})</span>
                  </span>
                  <span className="tabular-nums">{formatRupees(round2(l.unit * l.quantity))}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-white/90">
              <span className="mr-2 rounded-full bg-white px-2 py-0.5 text-xs font-extrabold text-iwash-primary">{site.offer.badge}</span>
              New customers: about <strong>{formatRupees(round2(total / 2))}</strong> on a first order in the app.
            </p>
            <button type="button" data-click-id="clear_estimate" onClick={() => setQty({})} className="mt-3 text-sm font-semibold text-[#7dd3fc] underline-offset-4 hover:underline">
              Clear
            </button>
          </>
        ) : (
          <p className="mt-3 text-sm text-white/65">Tap Add on the items you plan to send.</p>
        )}
        <p className="mt-3 hidden text-xs leading-relaxed text-white/50 lg:block">
          An estimate{hasKg ? " (per-kg items use the weight you enter)" : ""}. Delivery and add-ons are not included, and the final bill is based on the items we receive and check.
        </p>
      </div>
    </div>
  );
}
