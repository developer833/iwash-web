import { NextResponse, type NextRequest } from "next/server";
import { articles } from "@/lib/articles";
import { servicePages } from "@/lib/servicePages";
import { site } from "@/lib/site";

/**
 * With Cache Components, an unknown slug is served as 200 with a "not found"
 * body. Send it to a path that does not exist so it returns a real 404.
 */
const known: Record<string, Set<string>> = {
  services: new Set(servicePages.map((s) => s.slug)),
  locations: new Set<string>(site.areas.map((a) => a.slug)),
  blog: new Set(articles.map((a) => a.slug)),
};

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (known[section]?.has(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/_missing", request.url));
}

export const config = {
  matcher: ["/services/:slug", "/locations/:slug", "/blog/:slug"],
};
