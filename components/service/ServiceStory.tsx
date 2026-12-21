"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { ServicePage } from "@/lib/servicePages";
import { Illustration } from "@/components/service/Illustration";
import { MOTION_OK, WIDE_MOTION, useMedia } from "@/components/service/useMedia";

/**
 * The problem and how iWash answers it, told six ways. All of the text is in
 * the server HTML; scrolling only changes how it is presented.
 */
export function ServiceStory({ page }: { page: ServicePage }) {
  const stories = { pinned: Pinned, wipe: Wipe, index: IndexList, stack: Stack, sideways: Sideways, chapters: Chapters };
  const Story = stories[page.story];
  return <Story page={page} />;
}

type Props = { page: ServicePage };
type Pair = ServicePage["pairs"][number];

/** Fires when an item crosses the middle of the screen. */
const middle = { margin: "-48% 0px -48% 0px" };

function Heading({ page, dark = false }: Props & { dark?: boolean }) {
  return (
    <header>
      <p className={`text-xs font-bold uppercase tracking-[0.18em] ${dark ? "text-[var(--glow)]" : "text-[var(--accent)]"}`}>
        The problem, and our answer
      </p>
      <h2 className={`display display-md mt-3 ${dark ? "text-white" : "text-iwash-neutral"}`}>{page.storyTitle}</h2>
    </header>
  );
}

function Answer({ pair, dark = false }: { pair: Pair; dark?: boolean }) {
  return (
    <div className={`mt-6 border-l-4 pl-5 ${dark ? "border-[var(--glow)]" : "border-[var(--accent)]"}`}>
      <h4 className={`text-lg font-extrabold tracking-tight ${dark ? "text-[var(--glow)]" : "text-[var(--accent)]"}`}>
        iWash: {pair.solution}
      </h4>
      <p className={`mt-2 max-w-md leading-relaxed ${dark ? "text-white/85" : "text-iwash-ink-soft"}`}>{pair.answer}</p>
    </div>
  );
}

/** Scrollytelling: a pinned panel that changes colour as each step passes. */
function Pinned({ page }: Props) {
  const [active, setActive] = useState(0);
  const fills = ["var(--deep)", "var(--accent)"];

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Heading page={page} />
        <div className="mt-10 md:grid md:grid-cols-2 md:gap-16">
          <div className="sticky top-[var(--header-h)] z-10 h-[34svh] bg-white py-3 md:top-[calc(var(--header-h)+2rem)] md:h-[calc(100svh-var(--header-h)-7rem)] md:py-0">
            <div
              className="relative flex h-full items-center justify-center overflow-hidden rounded-[2rem] text-[var(--glow)] transition-colors duration-700"
              style={{ backgroundColor: fills[active % fills.length] }}
            >
              <Illustration slug={page.slug} className="h-4/5 max-h-80 w-4/5" />
              <p aria-hidden="true" className="display absolute bottom-4 right-6 text-6xl text-white/30 md:text-8xl">
                0{active + 1}
              </p>
            </div>
          </div>
          <ol>
            {page.pairs.map((pair, i) => (
              <motion.li
                key={pair.problem}
                className="flex min-h-[52svh] flex-col justify-center py-8 md:min-h-[80svh]"
                onViewportEnter={() => setActive(i)}
                viewport={middle}
              >
                <h3 className="display display-sm text-iwash-neutral">{pair.problem}</h3>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-iwash-ink-soft">{pair.detail}</p>
                <Answer pair={pair} />
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Curtain reveal: each problem is wiped away by its solution. */
function Wipe({ page }: Props) {
  const ref = useRef<HTMLElement>(null);
  const on = useMedia(MOTION_OK);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const layers = page.pairs.flatMap((p) => [
    { label: "The problem", title: p.problem, text: p.detail, solved: false },
    { label: "Solved by iWash", title: p.solution, text: p.answer, solved: true },
  ]);

  return (
    <section
      ref={ref}
      className="relative bg-[var(--deep)] motion-safe:h-[var(--track)]"
      style={{ "--track": `${layers.length * 70}svh` } as CSSProperties}
    >
      <div className="motion-safe:sticky motion-safe:top-0 motion-safe:flex motion-safe:h-[100svh] motion-safe:flex-col motion-safe:overflow-hidden">
        <div className="border-b border-white/15 px-5 pb-5 pt-[calc(var(--header-h)+1.25rem)] md:px-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--glow)]">The problem, and our answer</p>
          <h2 className="display display-sm mt-2 text-white">{page.storyTitle}</h2>
        </div>
        <div className="relative motion-safe:flex-1 motion-safe:overflow-hidden">
          {layers.map((layer, i) => (
            <Layer key={layer.title} layer={layer} index={i} count={layers.length} progress={scrollYProgress} on={on} slug={page.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Layer({
  layer,
  index,
  count,
  progress,
  on,
  slug,
}: {
  layer: { label: string; title: string; text: string; solved: boolean };
  index: number;
  count: number;
  progress: MotionValue<number>;
  on: boolean;
  slug: string;
}) {
  // Layer 0 is already showing; each later one slides up over the one before it.
  const step = 1 / (count - 0.5);
  const from = (index - 1) * step + step * 0.45;
  const top = useTransform(progress, [from, from + step * 0.55], [100, 0]);
  const clipPath = useTransform(top, (t) => `inset(${index === 0 ? 0 : t}% 0% 0% 0%)`);
  const edge = useTransform(top, (t) => `${t}%`);

  return (
    <motion.div
      className={`flex min-h-[60svh] items-center px-5 py-12 md:px-10 motion-safe:absolute motion-safe:inset-0 motion-safe:min-h-0 motion-safe:py-6 ${
        layer.solved ? "bg-[var(--tint)] text-iwash-neutral" : "bg-[var(--deep)] text-white"
      }`}
      style={on ? { clipPath } : undefined}
    >
      {/* The hem of the curtain, so the reveal reads as one surface sliding over another. */}
      {on && index > 0 ? (
        <motion.span aria-hidden="true" className="absolute inset-x-0 h-2 bg-[var(--accent)] shadow-[0_-12px_30px_rgba(0,0,0,0.35)]" style={{ top: edge }} />
      ) : null}
      <div className="mx-auto grid w-full max-w-[1300px] items-center gap-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className={`text-sm font-bold uppercase tracking-[0.18em] ${layer.solved ? "text-[var(--accent)]" : "text-[var(--glow)]"}`}>{layer.label}</p>
          <h3 className="display mt-4 text-[clamp(2.2rem,5.5vw,5rem)] leading-[0.98]">{layer.title}</h3>
          <p className={`mt-6 max-w-xl text-lg leading-relaxed ${layer.solved ? "text-iwash-ink-soft" : "text-white/85"}`}>{layer.text}</p>
        </div>
        <div className={`hidden justify-center md:flex ${layer.solved ? "text-[var(--accent)]" : "text-[var(--glow)] opacity-40"}`}>
          <Illustration slug={slug} className="h-72 w-72" />
        </div>
      </div>
    </motion.div>
  );
}

/** A pinned word beside a list that lights up as you read. */
function IndexList({ page }: Props) {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[var(--deep)] py-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-12 px-5 md:grid-cols-2 md:px-10">
        <div className="md:sticky md:top-[calc(var(--header-h)+4rem)] md:self-start">
          <Heading page={page} dark />
          <p aria-hidden="true" className="display mt-10 hidden text-[clamp(3rem,7vw,7rem)] text-[var(--glow)] md:block">
            {page.word}.
          </p>
          <div aria-hidden="true" className="mt-6 hidden text-[var(--glow)] md:block">
            <Illustration slug={page.slug} className="h-48 w-48" />
          </div>
        </div>
        <ol>
          {page.pairs.map((pair, i) => (
            <motion.li
              key={pair.problem}
              className={`border-t border-white/15 py-14 transition-opacity duration-500 md:flex md:min-h-[62svh] md:flex-col md:justify-center ${
                active === i ? "opacity-100" : "motion-safe:md:opacity-30"
              }`}
              onViewportEnter={() => setActive(i)}
              viewport={middle}
            >
              <span aria-hidden="true" className="text-sm font-bold tabular-nums text-[var(--glow)]">
                0{i + 1}
              </span>
              <h3 className="display display-sm mt-3 text-white">{pair.problem}</h3>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-white/75">{pair.detail}</p>
              <Answer pair={pair} dark />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Stacking sections: each card slides over the last and pushes it back. */
function Stack({ page }: Props) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        <Heading page={page} />
        <ol ref={ref} className="mt-10 space-y-[14svh]">
          {page.pairs.map((pair, i) => (
            <Card key={pair.problem} pair={pair} index={i} count={page.pairs.length} progress={scrollYProgress} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Card({ pair, index, count, progress }: { pair: Pair; index: number; count: number; progress: MotionValue<number> }) {
  const on = useMedia(MOTION_OK);
  const scale = useTransform(progress, [index / count, 1], [1, 1 - (count - 1 - index) * 0.05]);
  const look = [
    "bg-[var(--tint)] text-iwash-neutral",
    "bg-[var(--accent)] text-white",
    "bg-[var(--deep)] text-white",
  ][index % 3];
  const dark = index % 3 !== 0;

  return (
    <li className="sticky" style={{ top: `calc(var(--header-h) + ${1.5 + index * 1.25}rem)` }}>
      <motion.div
        className={`grid min-h-[58svh] origin-top gap-8 rounded-[2rem] p-7 shadow-[0_-20px_50px_-30px_rgba(2,20,40,0.45)] md:grid-cols-2 md:items-center md:p-14 ${look}`}
        style={on ? { scale } : undefined}
      >
        <div>
          <p className={`text-xs font-bold uppercase tracking-[0.18em] ${dark ? "text-white/85" : "text-[var(--accent)]"}`}>The problem</p>
          <h3 className="display display-sm mt-3">{pair.problem}</h3>
          <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/85" : "text-iwash-ink-soft"}`}>{pair.detail}</p>
        </div>
        <div className={`rounded-3xl p-6 md:p-8 ${dark ? "bg-white text-iwash-neutral" : "bg-[var(--deep)] text-white"}`}>
          <h4 className="text-xl font-extrabold tracking-tight">iWash: {pair.solution}</h4>
          <p className="mt-3 leading-relaxed opacity-85">{pair.answer}</p>
        </div>
      </motion.div>
    </li>
  );
}

/** Vertical scrolling moves the panels sideways on wide screens; a plain list otherwise. */
function Sideways({ page }: Props) {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const shift = useRef(0);
  const on = useMedia(WIDE_MOTION);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => -p * shift.current);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      shift.current = Math.max(0, el.scrollWidth - window.innerWidth);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [on]);

  return (
    <section
      ref={ref}
      className="relative bg-[var(--tint)] md:motion-safe:h-[var(--track)]"
      style={{ "--track": `${page.pairs.length * 85}svh` } as CSSProperties}
    >
      <div className="py-20 md:motion-safe:sticky md:motion-safe:top-0 md:motion-safe:flex md:motion-safe:h-[100svh] md:motion-safe:flex-col md:motion-safe:justify-center md:motion-safe:overflow-hidden md:motion-safe:pb-6 md:motion-safe:pt-[var(--header-h)]">
        <div className="px-5 md:px-10">
          <Heading page={page} />
        </div>
        <motion.ol
          ref={track}
          className="mt-8 flex flex-col gap-5 px-5 md:px-10 md:motion-safe:w-max md:motion-safe:flex-row"
          style={on ? { x } : undefined}
        >
          {page.pairs.map((pair, i) => (
            <li key={pair.problem} className="flex flex-col justify-between rounded-[2rem] bg-white p-7 md:p-10 md:motion-safe:h-[56svh] md:motion-safe:min-h-[26rem] md:motion-safe:w-[34rem]">
              <div>
                <span aria-hidden="true" className="display text-6xl text-[var(--accent)]">
                  0{i + 1}
                </span>
                <h3 className="display display-sm mt-4 text-iwash-neutral">{pair.problem}</h3>
                <p className="mt-3 leading-relaxed text-iwash-ink-soft">{pair.detail}</p>
              </div>
              <Answer pair={pair} />
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}

/** Scroll-based colour transition: the whole section changes colour chapter by chapter. */
function Chapters({ page }: Props) {
  const [active, setActive] = useState(0);
  const dark = active % 3 !== 0;
  const fill = ["var(--tint)", "var(--deep)", "var(--accent)"][active % 3];

  return (
    <section className="py-20 transition-colors duration-700 md:py-28" style={{ backgroundColor: fill }}>
      <div className="mx-auto max-w-[1100px] px-5 text-center md:px-10">
        <Heading page={page} dark={dark} />
        <ol>
          {page.pairs.map((pair, i) => (
            <motion.li
              key={pair.problem}
              className="flex min-h-[75svh] flex-col items-center justify-center"
              onViewportEnter={() => setActive(i)}
              viewport={middle}
            >
              <h3 className={`display text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.98] transition-colors duration-700 ${dark ? "text-white" : "text-iwash-neutral"}`}>
                {pair.problem}
              </h3>
              <p className={`mt-5 max-w-xl text-lg leading-relaxed ${dark ? "text-white/85" : "text-iwash-ink-soft"}`}>{pair.detail}</p>
              <div className="mt-10 max-w-xl rounded-3xl bg-white p-7 text-left shadow-2xl">
                <h4 className="text-xl font-extrabold tracking-tight text-[var(--accent)]">iWash: {pair.solution}</h4>
                <p className="mt-2 leading-relaxed text-iwash-ink-soft">{pair.answer}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
