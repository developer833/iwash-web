import type { NextConfig } from "next";

/** Item photos come from the iWash ERP. Only its icon folder may be optimised. */
function erpImagePatterns(): NonNullable<NextConfig["images"]>["remotePatterns"] {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_BASE_URL ?? "");
    return [
      {
        protocol: url.protocol === "http:" ? "http" : "https",
        hostname: url.hostname,
        ...(url.port ? { port: url.port } : {}),
        pathname: "/api/icons/**",
      },
    ];
  } catch {
    return [];
  }
}

const nextConfig: NextConfig = {
  images: { remotePatterns: erpImagePatterns() },
  redirects: async () => [
    // One address for search engines: send www to the bare domain.
    {
      source: "/:path*",
      has: [{ type: "host", value: "www.iwashlaundry.com" }],
      destination: "https://iwashlaundry.com/:path*",
      permanent: true,
    },
    { source: "/book", destination: "/download", permanent: true },
    { source: "/track", destination: "/download", permanent: true },
    // Pages from the previous website that Google still lists.
    { source: "/services", destination: "/#services", permanent: true },
    { source: "/services/blanket-cleaning", destination: "/services/blankets", permanent: true },
    { source: "/services/commercial-laundry", destination: "/laundry-for-businesses", permanent: true },
    { source: "/blog/same-day-laundry-pickup-and-delivery-kochi", destination: "/blog/laundry-delivery-options-kochi", permanent: true },
    { source: "/about", destination: "/", permanent: true },
  ],
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
