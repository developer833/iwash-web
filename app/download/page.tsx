import type { Metadata } from "next";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { AppDownloadSection } from "@/components/home/AppDownloadSection";

export const metadata: Metadata = pageMetadata({
  title: "Download the iWash app",
  description: `Download the ${site.name} app from Google Play or the App Store to book laundry and dry cleaning pickup and delivery all over ${site.region}.`,
  path: "/download",
});

export default function DownloadPage() {
  return <AppDownloadSection headingLevel="h1" />;
}
