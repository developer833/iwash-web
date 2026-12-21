import { articles } from "@/lib/articles";
import { audiences } from "@/lib/audiences";
import { servicePages } from "@/lib/servicePages";
import { site } from "@/lib/site";

export function GET() {
  const { address, contact, app } = site;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is operated by ${site.legalName}, based in ${address.locality}, ${address.region}, India. Orders are placed in the mobile app or by phone.`,
    "",
    "## Pages",
    "",
    `- [Home](${site.url}/): Services, how it works, service areas and FAQ`,
    `- [Laundry service in Kochi](${site.url}/laundry-service-kochi): Pickup and delivery across Kochi for laundry, ironing and dry cleaning`,
    `- [Prices](${site.url}/prices): Current price list per item, GST included`,
    `- [Customer testimonials](${site.url}/testimonials): Video stories from iWash customers`,
    `- [Contact](${site.url}/contact): Phone, WhatsApp, email and address`,
    `- [Get the app](${site.url}/download): Download the app and schedule a pickup`,
    "",
    ...audiences.map((a) => `- [${a.heading}](${site.url}/${a.slug}): ${a.description}`),
    "",
    "## Guides",
    "",
    ...articles.map((a) => `- [${a.title}](${site.url}/blog/${a.slug}): ${a.description}`),
    "",
    "## Service areas",
    "",
    ...site.areas.map((a) => `- [${a.name}](${site.url}/locations/${a.slug}): ${a.blurb}`),
    "",
    "## Services",
    "",
    ...servicePages.map((s) => `- [${s.name}](${site.url}/services/${s.slug}): ${s.description}`),
    "",
    "## How it works",
    "",
    ...site.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`),
    "",
    "## FAQ",
    "",
    ...site.faqs.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Contact",
    "",
    `- Phone: ${contact.phone}`,
    `- Email: ${contact.email}`,
    `- Address: ${address.street}, ${address.locality}, ${address.region} ${address.postalCode}`,
    `- Google Play: ${app.stores.android.href}`,
    `- App Store: ${app.stores.ios.href}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
