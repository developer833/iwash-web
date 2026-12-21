import type { Metadata } from "next";
import { site } from "@/lib/site";

/** 1200x630 JPGs in /public/og, sized for link previews. */
const share = (name: string, alt: string) => ({ url: `/og/${name}.jpg`, width: 1200, height: 630, alt });

export const serviceShareImage = (slug: string, alt: string) => share(`service-${slug}`, alt);

export const shareImages = {
  default: share("home", "A customer relaxing at home while an iWash team member collects the laundry"),
};

/** Share image for a photo in lib/assets.ts, by its source file. */
const byPhoto: Record<string, string> = {
  "/hero-bg.webp": "home",
  "/facility.webp": "facility",
  "/finishing-folded.jpg": "steam-press",
  "/pickup-van.jpg": "pickup-van",
  "/delivery.jpg": "doorstep-bag",
  "/packaging-cart.jpg": "packing",
};

export function photoShareImage(photo: { src: string | null; alt: string }) {
  const name = photo.src ? byPhoto[photo.src] : undefined;
  return name ? share(name, photo.alt) : shareImages.default;
}

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  image?: ReturnType<typeof share>;
  /** Use the title as written, without the "| iWash Laundry" suffix. */
  absoluteTitle?: boolean;
};

/**
 * Title, description, canonical and social tags for one page. Next merges
 * metadata shallowly, so a page has to set the whole openGraph block or it
 * inherits the home page's title and URL.
 */
export function pageMetadata({ title, description, path, image = shareImages.default, absoluteTitle }: PageMetadata): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      title: socialTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image.url] },
  };
}

/** Share image for a location page, generated from its own hero photo into /public/og/area-<slug>.jpg. */
export const areaShareImage = (slug: string, alt: string) => share(`area-${slug}`, alt);
