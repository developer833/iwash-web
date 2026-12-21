"use client";

import type { SyntheticEvent } from "react";
import { testimonials } from "@/lib/testimonials";

/** Starting one story pauses the others. */
function pauseOthers(e: SyntheticEvent<HTMLVideoElement>) {
  document.querySelectorAll<HTMLVideoElement>("video[data-story]").forEach((v) => {
    if (v !== e.currentTarget) v.pause();
  });
}

/**
 * The customer videos as portrait cards. Nothing downloads until a visitor
 * presses play: only the poster image loads with the page.
 */
export function VideoStories() {
  return (
    <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-10 pt-1 md:justify-center md:gap-6 lg:grid lg:grid-cols-2 lg:gap-8 lg:overflow-visible lg:pb-4">
      {testimonials.map((t) => (
        <li key={t.id} id={t.id} className="w-[76%] max-w-[20rem] shrink-0 snap-center scroll-mt-28 sm:w-[18rem] lg:w-auto lg:max-w-none">
          <figure className="h-full rounded-[2rem] bg-white p-2.5 ring-1 ring-iwash-neutral/10 shadow-[0_28px_60px_-36px_rgba(2,132,199,0.6)]">
            <video
              data-story
              controls
              playsInline
              preload="none"
              poster={t.poster}
              onPlay={pauseOthers}
              aria-label={t.summary}
              className="aspect-[9/16] w-full rounded-3xl lg:aspect-[4/5] bg-iwash-neutral object-cover"
            >
              <source src={t.video} type="video/mp4" />
            </video>
            <figcaption className="px-3 pb-2 pt-4">
              <span className="block font-display text-lg font-extrabold tracking-tight text-iwash-neutral">{t.name}</span>
              <span className="text-sm text-iwash-ink-soft">iWash customer · {t.seconds} sec video</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
