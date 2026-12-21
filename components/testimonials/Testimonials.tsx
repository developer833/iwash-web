import { Reveal } from "@/components/motion/Reveal";
import { VideoStories } from "@/components/testimonials/VideoStories";

/** Heading beside the customer videos. */
export function Testimonials({ headingLevel: Heading = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return (
    <section
      aria-labelledby="stories-heading"
      className={`bg-linear-to-b from-white via-iwash-border/60 to-white ${
        Heading === "h1" ? "pb-20 pt-[calc(var(--header-h)+3rem)] md:pb-32 md:pt-[calc(var(--header-h)+5rem)]" : "py-20 md:py-32"
      }`}
    >
      <div className="mx-auto grid max-w-[1680px] grid-cols-[minmax(0,1fr)] gap-10 px-5 md:px-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] lg:items-center lg:gap-16">
        <Reveal>
          <p className="eyebrow">Customer stories</p>
          <Heading id="stories-heading" className="display display-md mt-4 text-iwash-neutral">
            Hear it from our customers.
          </Heading>
          <p className="lede mt-5 max-w-md">
            People who send us their laundry, in their own words. Press play to watch.
          </p>
        </Reveal>
        <VideoStories />
      </div>
    </section>
  );
}
