import { Testimonials } from "@/components/testimonials/Testimonials";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { testimonials } from "@/lib/testimonials";

export const metadata = pageMetadata({
  title: "Customer video testimonials",
  description: "Watch iWash customers talk about our laundry pickup and delivery service in Kochi, in their own words.",
  path: "/testimonials",
});

// VideoObject only. No Review or rating markup: Google does not show stars for
// reviews a business publishes about itself.
const structuredData = testimonials.map((t) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: `${t.name} on ${site.name}`,
  description: t.summary,
  thumbnailUrl: `${site.url}${t.poster}`,
  contentUrl: `${site.url}${t.video}`,
  uploadDate: `${t.uploaded}T00:00:00+05:30`,
  duration: `PT${t.seconds}S`,
}));

export default function TestimonialsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Testimonials headingLevel="h1" />
    </>
  );
}
