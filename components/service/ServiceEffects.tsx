"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { site } from "@/lib/site";
import { MOTION_OK, useMedia } from "@/components/service/useMedia";

/** Thin reading-progress line under the header. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-[var(--header-h)] z-40 h-1 origin-left bg-[var(--accent)]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

/** A colour band of large words that travels as the page scrolls. */
export function WordBand({ words }: { words: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useMedia(MOTION_OK);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden bg-[var(--accent)] py-5 md:py-8">
      <motion.div className="flex w-max items-center" style={on ? { x } : undefined}>
        {[0, 1, 2].flatMap((copy) =>
          words.map((word) => (
            <span key={`${copy}-${word}`} className="flex items-center">
              <span className="display whitespace-nowrap px-6 text-[clamp(2.2rem,5vw,4.5rem)] text-white">{word}</span>
              <span className="text-2xl text-white/60">&#10022;</span>
            </span>
          )),
        )}
      </motion.div>
    </div>
  );
}

/** Floating action pill, shown once the opening section has been read. */
export function ServiceDock({ name, quote }: { name: string; quote: boolean }) {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const end = document.documentElement.scrollHeight - window.innerHeight;
    setShow(y > window.innerHeight * 0.9 && y < end - 700);
  });

  return (
    <div
      inert={!show}
      className={`fixed bottom-4 left-3 z-40 flex items-center gap-1 rounded-full bg-iwash-neutral/95 p-1.5 text-white shadow-2xl backdrop-blur transition-[opacity,transform] duration-500 md:bottom-6 md:left-1/2 md:-translate-x-1/2 ${
        show ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"
      }`}
    >
      <Link href="/#services" aria-label="All services" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/15">
        <span aria-hidden="true">&larr;</span>
      </Link>
      <span className="hidden whitespace-nowrap px-3 text-sm font-semibold sm:block">{name}</span>
      {!quote ? (
        <a href="#prices" className="flex h-10 items-center rounded-full px-4 text-sm font-semibold hover:bg-white/15">
          Prices
        </a>
      ) : null}
      <Link
        href={quote ? site.contact.phoneHref : site.app.href}
        className="flex h-10 items-center whitespace-nowrap rounded-full bg-white px-5 text-sm font-bold text-iwash-neutral"
      >
        {quote ? "Call for quote" : "Book pickup"}
      </Link>
    </div>
  );
}
