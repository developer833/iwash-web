/**
 * Customer video stories. Names are the ones shown on screen in each video.
 * Add only real customers who have agreed to appear.
 */
export type Testimonial = {
  id: string;
  name: string;
  /** What the video is, in plain words. Used on the card and in structured data. */
  summary: string;
  video: string;
  poster: string;
  /** Running time in whole seconds. */
  seconds: number;
  /** Date first published on this site, for structured data. */
  uploaded: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "mithun",
    name: "Mithun",
    summary: "Mithun, an iWash customer, on using the laundry pickup service.",
    video: "/testimonials/T1.mp4",
    poster: "/testimonials/mithun.webp",
    seconds: 42,
    uploaded: "2026-12-19",
  },
  {
    id: "shyam-dev",
    name: "Shyam Dev",
    summary: "Shyam Dev, an iWash customer, on the laundry service, in Malayalam.",
    video: "/testimonials/T2.mp4",
    poster: "/testimonials/shyam-dev.webp",
    seconds: 46,
    uploaded: "2026-12-19",
  },
];
