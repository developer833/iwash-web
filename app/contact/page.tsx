import type { ReactNode } from "react";
import { PageIntro } from "@/components/site/PageIntro";
import { ButtonLink } from "@/components/ui/Button";
import { whatsappHref } from "@/components/site/WhatsAppButton";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

const { address, contact } = site;
const fullAddress = `${address.street}, ${address.locality}, ${address.region} ${address.postalCode}`;

export const metadata = pageMetadata({
  title: "Contact us",
  description: `Call ${contact.phone}, message us on WhatsApp or email ${contact.email} to arrange a laundry pickup or ask about an order.`,
  path: "/contact",
});

const link = "font-semibold text-iwash-primary underline-offset-4 hover:underline";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <dt className="text-sm font-semibold text-iwash-neutral">{label}</dt>
      <dd className="leading-relaxed text-iwash-ink-soft">{children}</dd>
    </div>
  );
}

export default function ContactPage() {
  const chat = whatsappHref("Hi iWash, I have a question about your laundry service.");

  return (
    <>
      <PageIntro eyebrow="Contact" title="Contact iWash Laundry.">
        <p>Call, message or email us about a pickup, an order or bulk laundry.</p>
      </PageIntro>

      <div className="mx-auto max-w-[1680px] px-5 pb-24 md:px-10 md:pb-32">
        <dl className="max-w-2xl divide-y divide-iwash-border border-y border-iwash-border">
          <Row label="Phone">
            <a href={contact.phoneHref} className={link}>
              {contact.phone}
            </a>
          </Row>
          {chat ? (
            <Row label="WhatsApp">
              <a href={chat} target="_blank" rel="noopener noreferrer" className={link}>
                Message us on WhatsApp
              </a>
            </Row>
          ) : null}
          <Row label="Email">
            <a href={`mailto:${contact.email}`} className={link}>
              {contact.email}
            </a>
          </Row>
          <Row label="Address">
            <address className="not-italic">{fullAddress}</address>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${fullAddress}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              Open in Google Maps
            </a>
          </Row>
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={site.app.href} size="lg">
            {site.app.label}
          </ButtonLink>
          <ButtonLink href="/prices" variant="secondary" size="lg">
            See prices
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
