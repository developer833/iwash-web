"use client";

import { useEffect } from "react";

type EventParams = Record<string, string>;

/** The Google tag in the site's GTM container processes these event commands. */
export function track(event: string, params: EventParams = {}) {
  const analytics = window as Window & {
    gtag?: (command: "event", name: string, params: EventParams) => void;
  };
  analytics.gtag?.("event", event, { ...params, click_page: window.location.pathname });
}

type Click = { event: string; buttonId: string; params?: EventParams };

const pages: Record<string, string> = {
  "/prices": "view_prices",
  "/contact": "view_contact",
  "/locations": "view_locations",
  "/testimonials": "view_testimonials",
  "/laundry-service-kochi": "view_kochi_laundry",
  "/blog": "view_guides",
};

const sections: Record<string, string> = {
  "#estimate": "get_price_estimate",
  "#prices": "view_service_prices",
  "#services": "view_services",
  "#how-it-works": "view_how_it_works",
  "#faq": "view_faq",
};

function linkClick(link: HTMLAnchorElement): Click | null {
  const { protocol, hostname, origin, pathname, hash } = link;
  if (protocol === "tel:") return { event: "phone_click", buttonId: "call" };
  if (protocol === "mailto:") return { event: "email_click", buttonId: "email" };

  if (protocol === "https:") {
    if (hostname === "play.google.com") {
      return { event: "google_play_click", buttonId: "google_play", params: { platform: "android" } };
    }
    if (hostname === "apps.apple.com") {
      return { event: "app_store_click", buttonId: "app_store", params: { platform: "ios" } };
    }
    if (hostname === "wa.me" || hostname === "api.whatsapp.com") {
      return { event: "whatsapp_click", buttonId: "whatsapp" };
    }
    if ((hostname === "www.google.com" && pathname.startsWith("/maps/")) || hostname === "maps.app.goo.gl") {
      return { event: "directions_click", buttonId: "get_directions" };
    }
  }

  if (origin !== window.location.origin) return null;

  const path = pathname.replace(/\/$/, "") || "/";
  if (path === "/download" || hash === "#download") {
    return { event: "booking_cta_click", buttonId: "get_the_app" };
  }

  const buttonId = sections[hash] ?? pages[path];
  if (buttonId) return { event: "site_cta_click", buttonId, params: { link_path: path } };

  if (path.startsWith("/services/")) {
    return { event: "site_cta_click", buttonId: "view_service", params: { link_path: path } };
  }
  if (path.startsWith("/locations/")) {
    return { event: "site_cta_click", buttonId: "view_location", params: { link_path: path } };
  }
  if (path.startsWith("/blog/")) {
    return { event: "site_cta_click", buttonId: "view_guide", params: { link_path: path } };
  }
  if (path.startsWith("/laundry-for-")) {
    return { event: "site_cta_click", buttonId: "view_laundry_options", params: { link_path: path } };
  }
  return null;
}

/** Delegation covers shared links and buttons across client-side navigation. */
export function Analytics() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest<HTMLElement>("a[href], button[data-click-id], summary[data-click-id]");
      if (!control || control.closest('[inert], :disabled, [aria-disabled="true"]')) return;

      const link = control instanceof HTMLAnchorElement ? control : null;
      if (event.type === "auxclick" && (event.button !== 1 || !link)) return;

      const click = link ? linkClick(link) : null;
      const buttonId = control.dataset.clickId ?? click?.buttonId;
      if (!buttonId) return;

      const region = control.closest<HTMLElement>("[data-click-location], section[id], section[aria-labelledby], header, footer");
      const buttonLocation =
        region?.dataset.clickLocation || region?.id || region?.getAttribute("aria-labelledby") || region?.localName || "main";
      track(click?.event ?? "site_cta_click", {
        ...click?.params,
        button_id: buttonId,
        button_location: buttonLocation,
      });
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);
  return null;
}
