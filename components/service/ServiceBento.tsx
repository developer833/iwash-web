import Link from "next/link";
import type { ReactNode } from "react";
import type { ServicePage } from "@/lib/servicePages";
import { site } from "@/lib/site";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Illustration } from "@/components/service/Illustration";

type Key = "art" | "photo" | "send" | "fact" | "care" | "offer";

/** Tile order and spans on a six-column grid. Each layout fills its rows exactly. */
const layouts: Record<ServicePage["bento"]["layout"], [Key, string][]> = {
  a: [
    ["art", "md:col-span-3 md:row-span-2"],
    ["photo", "md:col-span-3 md:row-span-2"],
    ["send", "md:col-span-2"],
    ["fact", "md:col-span-2"],
    ["offer", "md:col-span-2"],
    ["care", "md:col-span-6"],
  ],
  b: [
    ["photo", "md:col-span-2 md:row-span-3"],
    ["art", "md:col-span-4 md:row-span-2"],
    ["send", "md:col-span-2"],
    ["fact", "md:col-span-2"],
    ["care", "md:col-span-4"],
    ["offer", "md:col-span-2"],
  ],
  c: [
    ["care", "md:col-span-2 md:row-span-2"],
    ["art", "md:col-span-2 md:row-span-2"],
    ["fact", "md:col-span-2"],
    ["offer", "md:col-span-2"],
    ["photo", "md:col-span-4"],
    ["send", "md:col-span-2"],
  ],
  d: [
    ["send", "md:col-span-4"],
    ["fact", "md:col-span-2"],
    ["art", "md:col-span-2 md:row-span-2"],
    ["photo", "md:col-span-4 md:row-span-2"],
    ["care", "md:col-span-4"],
    ["offer", "md:col-span-2"],
  ],
};

export function ServiceBento({ page }: { page: ServicePage }) {
  const { bento } = page;
  const label = "text-xs font-bold uppercase tracking-[0.16em]";

  const tiles: Record<Key, ReactNode> = {
    art: (
      <div className="flex h-full min-h-72 flex-col items-center justify-between gap-4 rounded-[2rem] bg-[var(--deep)] p-7 text-[var(--glow)]">
        <Illustration slug={page.slug} className="my-auto h-44 w-44 md:h-56 md:w-56" />
        <p className="text-center text-lg font-bold tracking-tight text-white">{bento.caption}</p>
      </div>
    ),
    photo: (
      <ParallaxImage
        photo={page.photos[1]}
        aspect="h-full min-h-72"
        sizes="(min-width: 768px) 60vw, 92vw"
        className="overflow-hidden rounded-[2rem]"
      />
    ),
    send: (
      <div className="h-full rounded-[2rem] bg-white p-7 ring-1 ring-iwash-neutral/10">
        <h3 className={`${label} text-[var(--accent)]`}>What you can send</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {bento.send.map((item) => (
            <li key={item} className="rounded-full bg-[var(--tint)] px-3.5 py-1.5 text-sm font-semibold text-iwash-neutral">
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
    fact: (
      <div className="flex h-full flex-col justify-between gap-6 rounded-[2rem] bg-[var(--tint)] p-7">
        <p className="display text-[clamp(2.2rem,3.6vw,3.6rem)] text-[var(--accent)]">{bento.fact.value}</p>
        <p className="leading-relaxed text-iwash-neutral">{bento.fact.label}</p>
      </div>
    ),
    care: (
      <div className="h-full rounded-[2rem] bg-white p-7 ring-1 ring-iwash-neutral/10">
        <h3 className={`${label} text-[var(--accent)]`}>How it goes</h3>
        <ol className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
          {bento.care.map((step, i) => (
            <li key={step} className="flex items-center gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-extrabold text-white">
                {i + 1}
              </span>
              <span className="font-bold tracking-tight text-iwash-neutral">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    ),
    offer: (
      <Link
        href={site.app.href}
        className="group flex h-full flex-col justify-between gap-6 rounded-[2rem] bg-[var(--accent)] p-7 text-white transition-transform duration-500 hover:-translate-y-1"
      >
        <p className="display text-[clamp(2.2rem,3.6vw,3.6rem)]">{site.offer.badge}</p>
        <p className="font-semibold">
          Your first order, booked in the app{" "}
          <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">
            &rarr;
          </span>
        </p>
      </Link>
    ),
  };

  return (
    <section aria-labelledby="bento-heading" className="bg-iwash-surface py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <h2 id="bento-heading" className="display display-md text-iwash-neutral">
          {page.name}, at a glance
        </h2>
        <Reveal stagger className="mt-10 grid gap-4 md:grid-cols-6 md:gap-5" viewport={{ once: true, amount: 0.1 }}>
          {layouts[bento.layout].map(([key, span]) => (
            <RevealItem key={key} className={`motion-reset ${span}`}>
              {tiles[key]}
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
