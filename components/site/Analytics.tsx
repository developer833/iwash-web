"use client";

import { useEffect } from "react";

/** Sends an event to the Google Tag Manager data layer already on the site. */
export function track(event: string, params: Record<string, string> = {}) {
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer ??= []).push({ event, ...params });
}

function eventFor(href: string): [string, Record<string, string>] | null {
  // A store click is interest, not an install; installs and bookings happen outside the website.
  if (href.startsWith("https://play.google.com/")) return ["app_store_click", { platform: "android" }];
  if (href.startsWith("https://apps.apple.com/")) return ["app_store_click", { platform: "ios" }];
  if (href.startsWith("https://wa.me/")) return ["whatsapp_click", {}];
  if (href.startsWith("tel:")) return ["phone_click", {}];
  if (href === "/download") return ["booking_cta_click", {}];
  return null;
}

/** One listener for every link on the site, so new buttons are tracked without extra code. */
export function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element).closest?.("a")?.getAttribute("href");
      const found = href ? eventFor(href) : null;
      if (found) track(found[0], { ...found[1], page_path: location.pathname });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
