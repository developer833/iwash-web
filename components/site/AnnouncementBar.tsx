import Link from "next/link";
import { site } from "@/lib/site";
import { ScrubReveal } from "@/components/site/ScrubReveal";

/** A fixed bar above the header. The offer is scrubbed clean once on load; the whole bar opens the app page. */
export function AnnouncementBar() {
  return (
    <div data-click-location="offer_banner" className="fixed inset-x-0 top-0 z-[60] h-[var(--bar-h)] bg-black">
      <Link
        href={site.app.href}
        className="flex h-full items-center justify-center gap-2 px-3 font-bungee text-[0.66rem] uppercase leading-none tracking-wide text-white sm:text-sm sm:tracking-[0.08em]"
      >
        <ScrubReveal>Flat 50% off</ScrubReveal>
        <span>on your first order via the app</span>
        <span aria-hidden="true" className="hidden text-[#38bdf8] sm:inline">
          &rarr;
        </span>
      </Link>
    </div>
  );
}
