"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import type { Photo } from "@/lib/assets";
import type { ServicePage } from "@/lib/servicePages";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { Illustration } from "@/components/service/Illustration";
import { CurtainRod, Drape } from "@/components/service/Drape";
import { MOTION_OK, useMedia } from "@/components/service/useMedia";

/** Six openings. The headline is plain visible text in the server HTML in all of them. */
export function ServiceHero({ page }: { page: ServicePage }) {
  const heroes = { expand: Expand, split: Split, cover: Cover, curtains: Curtains, strip: Strip, layers: Layers };
  const Hero = heroes[page.hero];
  return <Hero page={page} />;
}

type Props = { page: ServicePage };

function Copy({ page, dark = false, center = false }: Props & { dark?: boolean; center?: boolean }) {
  const soft = dark ? "text-white/85" : "text-iwash-ink-soft";
  const tone = dark ? "text-[var(--glow)]" : "text-[var(--accent)]";

  return (
    <div className={center ? "mx-auto max-w-4xl text-center" : "max-w-3xl"}>
      <nav aria-label="Breadcrumb" className={`text-sm ${soft}`}>
        <ol className={`flex flex-wrap gap-2 ${center ? "justify-center" : ""}`}>
          <li>
            <Link href="/" className="underline-offset-4 hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/#services" className="underline-offset-4 hover:underline">
              Services
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold">
            {page.name}
          </li>
        </ol>
      </nav>
      <p className={`mt-6 text-xs font-bold uppercase tracking-[0.18em] ${tone}`}>{page.name} in Kochi</p>
      <h1 className={`display mt-4 text-[clamp(2.6rem,6.2vw,6rem)] leading-[0.95] ${dark ? "text-white" : "text-iwash-neutral"}`}>
        <span className="block">{page.headline[0]}</span> <span className={`block ${tone}`}>{page.headline[1]}</span>
      </h1>
      <p className={`mt-6 max-w-xl text-lg leading-relaxed ${soft} ${center ? "mx-auto" : ""}`}>{page.intro}</p>
      <div className={`mt-8 flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
        <ButtonLink href={site.app.href} size="lg" variant={dark ? "light" : "primary"}>
          {site.app.label}
        </ButtonLink>
        <a
          href={page.price.kind === "quote" ? site.contact.phoneHref : "#prices"}
          className={`inline-flex h-14 items-center rounded-[3px] px-7 text-base font-semibold ring-1 ring-inset transition-colors ${
            dark ? "text-white ring-white/50 hover:bg-white/15" : "text-iwash-neutral ring-iwash-neutral/25 hover:bg-iwash-neutral hover:text-white"
          }`}
        >
          {page.price.kind === "quote" ? "Call for a quote" : "See prices"}
        </a>
      </div>
    </div>
  );
}

/** A photo that drifts slower than the page inside a clipped frame. */
function Drift({ photo, sizes, preload, range = 8 }: { photo: Photo; sizes: string; preload?: boolean; range?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useMedia(MOTION_OK);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${range}%`, `${range}%`]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div className="absolute inset-x-0 -inset-y-[9%]" style={on ? { y } : undefined}>
        <Image
          src={photo.src!}
          alt={photo.alt}
          fill
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          className="object-cover"
          style={{ objectPosition: photo.focal }}
        />
      </motion.div>
    </div>
  );
}

/** Centred headline, then a photo that grows to the full width as you scroll. */
function Expand({ page }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useMedia(MOTION_OK);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.1"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.78, 1]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], [64, 0]);

  return (
    <section className="bg-[var(--tint)]">
      <div className="px-5 pb-12 pt-[calc(var(--header-h)+3rem)] md:px-10">
        <Copy page={page} center />
      </div>
      <div ref={ref}>
        <motion.div className="relative h-[62svh] overflow-hidden md:h-[88svh]" style={on ? { scale, borderRadius } : undefined}>
          <Drift photo={page.photos[0]} sizes="100vw" preload />
        </motion.div>
      </div>
    </section>
  );
}

/** Copy on one side, a photo on the other that a coloured curtain lifts off. */
function Split({ page }: Props) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] bg-white md:min-h-[100svh] md:grid-cols-2">
      <div className="flex items-center px-5 pb-12 pt-[calc(var(--header-h)+3rem)] md:px-10 lg:px-16">
        <Copy page={page} />
      </div>
      <div className="relative min-h-[60svh] overflow-hidden">
        <Drift photo={page.photos[0]} sizes="(min-width: 768px) 50vw, 100vw" preload />
        <span aria-hidden="true" className="svc-curtain absolute inset-0 bg-[var(--accent)]" />
      </div>
    </section>
  );
}

/** Full-screen photograph with the headline at its foot. */
function Cover({ page }: Props) {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[var(--deep)]">
      <div className="absolute inset-0 -z-10">
        <Drift photo={page.photos[0]} sizes="100vw" preload range={9} />
        <div className="absolute inset-0 bg-linear-to-t from-[var(--deep)] via-[color-mix(in_srgb,var(--deep)_55%,transparent)] to-[color-mix(in_srgb,var(--deep)_10%,transparent)]" />
      </div>
      <div className="w-full px-5 pb-16 pt-[calc(var(--header-h)+3rem)] md:px-10 md:pb-24">
        <Copy page={page} dark />
      </div>
    </section>
  );
}

/** Two drapes that part as you scroll, revealing the room behind. */
function Curtains({ page }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const left = useTransform(scrollYProgress, [0, 0.85], ["0%", "-88%"]);
  const right = useTransform(scrollYProgress, [0, 0.85], ["0%", "88%"]);
  const hint = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  return (
    <section ref={ref} className="relative bg-[var(--deep)] motion-safe:h-[200svh]">
      <div className="relative flex min-h-[100svh] items-center justify-center overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-[100svh]">
        <Image
          src={page.photos[0].src!}
          alt={page.photos[0].alt}
          fill
          preload
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: page.photos[0].focal }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[color-mix(in_srgb,var(--deep)_55%,transparent)]" />
        <CurtainRod />
        <motion.div aria-hidden="true" className="absolute bottom-6 left-0 top-[calc(var(--header-h)+0.6rem)] hidden w-[51%] motion-safe:block" style={{ x: left }}>
          <Drape side="l" />
        </motion.div>
        <motion.div aria-hidden="true" className="absolute bottom-6 right-0 top-[calc(var(--header-h)+0.6rem)] hidden w-[51%] motion-safe:block" style={{ x: right }}>
          <Drape side="r" />
        </motion.div>
        <div className="relative z-10 px-5 pb-10 pt-[calc(var(--header-h)+2rem)] [text-shadow:0_4px_30px_rgba(0,0,0,0.6)]">
          <Copy page={page} dark center />
        </div>
        <motion.p
          aria-hidden="true"
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-xs font-bold uppercase tracking-[0.2em] text-white motion-safe:block max-md:hidden"
          style={{ opacity: hint }}
        >
          Scroll to open
        </motion.p>
      </div>
    </section>
  );
}

/** Oversized headline over a strip of tiles that slides sideways with the scroll. */
function Strip({ page }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useMedia(MOTION_OK);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0.2, 0.9], ["0%", "-38%"]);

  const tile = (className: string, children: ReactNode) => (
    <div className={`relative h-[52svh] shrink-0 overflow-hidden rounded-[2rem] md:h-[68svh] ${className}`}>{children}</div>
  );

  return (
    <section className="overflow-x-clip bg-white pb-6">
      <div className="px-5 pb-10 pt-[calc(var(--header-h)+3rem)] md:px-10">
        <Copy page={page} />
      </div>
      <div ref={ref} className={on ? "" : "overflow-x-auto"}>
        <motion.div className="flex w-max gap-4 px-5 md:gap-6 md:px-10" style={on ? { x } : undefined}>
          {tile(
            "w-[86vw] md:w-[64vw]",
            <Image src={page.photos[0].src!} alt={page.photos[0].alt} fill preload sizes="(min-width: 768px) 64vw, 86vw" className="object-cover" />,
          )}
          {tile(
            "flex w-[70vw] items-end bg-[var(--accent)] p-8 md:w-[34vw]",
            <p aria-hidden="true" className="display text-[clamp(2.5rem,5vw,5rem)] text-white">
              {page.word}
            </p>,
          )}
          {tile(
            "flex w-[70vw] items-center justify-center bg-[var(--deep)] text-[var(--glow)] md:w-[40vw]",
            <Illustration slug={page.slug} className="h-3/5 w-3/5" />,
          )}
        </motion.div>
      </div>
    </section>
  );
}

/** A giant word, an arched photo and two chips, each moving at its own speed. */
function Layers({ page }: Props) {
  const ref = useRef<HTMLElement>(null);
  const on = useMedia(MOTION_OK);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const word = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fast = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const slow = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const chip = "absolute z-10 rounded-full bg-white px-5 py-3 text-sm font-bold text-iwash-neutral shadow-xl";

  return (
    <section ref={ref} className="relative overflow-hidden bg-[var(--tint)] pb-20 pt-[calc(var(--header-h)+3rem)]">
      <motion.p
        aria-hidden="true"
        className="display pointer-events-none absolute bottom-0 left-4 whitespace-nowrap text-[24vw] leading-[0.8] text-[var(--accent)] opacity-10"
        style={on ? { x: word } : undefined}
      >
        {page.word}
      </motion.p>
      <div className="relative mx-auto grid max-w-[1680px] grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 md:grid-cols-[1.15fr_1fr] md:px-10">
        <Copy page={page} />
        <div className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-[3/4] overflow-hidden rounded-b-[2rem] rounded-t-full">
            <Drift photo={page.photos[0]} sizes="(min-width: 768px) 448px, 92vw" preload />
          </div>
          <motion.p className={`${chip} -left-2 top-1/3 md:-left-10`} style={on ? { y: fast } : undefined}>
            Collected from your door
          </motion.p>
          <motion.p className={`${chip} -right-2 bottom-10 md:-right-6`} style={on ? { y: slow } : undefined}>
            {page.price.kind === "quote" ? "Quote before pickup" : "GST included"}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
