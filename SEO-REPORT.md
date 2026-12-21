# iWash SEO report (20 December 2026)

Status: implemented and tested locally on a production build. **Not committed or deployed.**

## 1. Audit

| Finding | Status |
|---|---|
| No guides or customer-specific pages | Added |
| No `/locations` directory; breadcrumbs pointed to a homepage anchor | Fixed |
| Unknown `/services/`, `/locations/` slugs returned 200 (soft 404) | Fixed with `proxy.ts`, now 404 |
| No tracking of app, phone, WhatsApp or estimator clicks | Added (GTM data layer) |
| Location pages did not link to service pages | Fixed |
| "Best laundry service in X?" FAQ repeated on five pages | Replaced with a turnaround FAQ |
| Delivery time stated inconsistently or not at all | One source in `lib/site.ts`; charges come from the live price list |
| Home services FAQ incomplete | Fixed |
| Homepage, Kochi and prices titles did not match their search intent | Rewritten |
| Prices and location pages slow to show main content on phones (5.9 s, 5.4 s) | Fixed (see 8) |

## 2. Keyword-to-page mapping

Volumes are **India-wide** monthly figures from Ubersuggest; it gave no Kochi-only volumes. "n/c" means not checked.

| Intent | Keywords (volume, difficulty) | Page |
|---|---|---|
| Brand and Kerala | doorstep laundry, laundry pickup Kerala (n/c) | `/` |
| City service | laundry kochi (260, 11); laundry near me (201,000, 52); best laundry near me (2,900, 15); pickup and delivery, laundry app Kochi (n/c) | `/laundry-service-kochi` |
| Price | laundry price/rates Kochi, ironing charges (n/c) | `/prices` |
| Dry cleaning | dry cleaning kochi (210, 20); dry clean laundry near me (1,600) | `/services/dry-cleaning` |
| Ironing | iron laundry near me (720, 22) | `/services/ironing` |
| Shoes | shoe laundry near me (9,900, 13) | `/services/shoe-cleaning` |
| Fast | express laundry near me (880, 24); same day laundry Kochi (n/c) | `/services/express-laundry` |
| Wash and fold, carpet, curtain, blanket | n/c | matching `/services/` page |
| Commercial and bulk | n/c | `/laundry-for-businesses` |
| Professionals, students, hostels | n/c | `/laundry-for-*` |
| Local | laundry in Kakkanad, Infopark, Palarivattom, Aluva, Pukkattupady (n/c) | `/locations/*` |
| Questions | cost, monsoon, per-item vs per-kg, sarees (n/c) | `/blog/*` |
| Malayalam | തുണി അലക്കൽ സർവീസ് കൊച്ചി (n/c) | one paragraph on the Kochi page |

Not targeted: "self laundry" and "public laundry near me" (iWash does not offer self-service).

## 3. Existing pages updated

- `/`: new title and description; "Laundry Pickup & Delivery Across Kerala" is the second line of the H1, under "Laundry, done. Delivered." so the design is kept; delivery options under the estimator; links to the Kochi page and all areas.
- `/laundry-service-kochi`: new title and H1; Cochin and Ernakulam mentioned; links to customer pages and guides; Malayalam paragraph.
- `/prices`: new title and H1; pricing FAQ and related links.
- `/locations/*`: links to all services and the Kochi page; breadcrumb and FAQ fixes.
- `/services/*`: turnaround and pickup-area section. Blankets retitled.
- Header, footer, sitemap, `llms.txt`.

## 4. New pages

- `/locations`
- `/services/express-laundry` (reuses existing photos)
- `/laundry-for-professionals`, `-students`, `-hostels`, `-businesses`
- `/blog` and 15 guides (about 300-470 words each including page text; worth expanding with your own experience and photos)

**No new location pages.** Edappally, Kaloor, Kadavanthra, Vennala, Vazhakkala and others are already listed inside the Palarivattom and Kakkanad pages. Separate pages need confirmed coverage and something genuinely local to say.

## 5. Technical changes

- Real 404s for unknown slugs (`proxy.ts`).
- Permanent redirects: `/services/blanket-cleaning` to `/services/blankets`, `/services/commercial-laundry` to `/laundry-for-businesses`.
- One heading-width change to stop text jumping while fonts load.
- Location and price page content no longer waits for JavaScript to appear.

## 6. Sitemap and robots.txt

Sitemap lists 45 URLs and is generated from the content files. `robots.txt` already allowed crawling and pointed to the sitemap; unchanged.

## 7. Structured data

All JSON-LD on the 45 pages parses and has the main fields checked: business 45, breadcrumbs 40, service 23, article 15, FAQ 6, video 2.

Google's Rich Results Test cannot reach a local build: run it after deploying. Google shows FAQ rich results only for limited site types, so do not expect them. No ratings or reviews are marked up.

## 8. Testing

- Build and type check pass. Lint: one older warning (`components/home/HangingOffer.tsx`). The project has no test suite.
- Crawl: no broken internal links, duplicate titles or descriptions, wrong canonicals, `noindex`, missing H1, images without `alt`, or orphan pages.
- Tracking events fired in a headless browser.
- Screenshots checked at 390 px and 1440 px; no sideways scroll on mobile.

Lab measurements (headless Edge; mobile with 4x CPU slowdown and 1.6 Mbps):

| Page (mobile) | Largest content paint |
|---|---|
| `/` | 2.4-2.7 s (at the 2.5 s limit) |
| `/laundry-service-kochi` | 2.1 s |
| `/prices` | 2.1 s (was 5.9 s) |
| `/locations/kakkanad` | 1.2 s (was 5.4 s) |
| Guides, customer pages, express page | 0.9-1.3 s |

Layout shift was 0.07 or lower on the 12 pages checked. Interaction delay (INP) needs real visitor data. These are not field results and no Lighthouse run was made.

## 9. Internal linking

- Header, footer: services, areas, `/locations`, guides, business laundry.
- Home to Kochi and `/locations`; Kochi to services, areas, customer pages, guides.
- Services to areas, Kochi, guides index. Areas to services, Kochi, prices.
- Guides to services, prices, areas; customer pages to services, guides, Kochi.
- No orphans. Weakest: the same-day guide and other niche guides (1-2 linking pages).

## 10. Monitoring

**Search Console**
1. After deploying, submit `https://iwashlaundry.com/sitemap.xml` under Sitemaps.
2. Request indexing for `/laundry-service-kochi`, `/prices`, `/locations` and `/blog`.
3. Weekly: Performance report, compare 28 days with the previous 28. Watch clicks, impressions, CTR and position by query and page. Filter queries containing "kochi", "near me", "price".
4. Monthly: Pages report for "not indexed" reasons; Core Web Vitals report.

**Conversions (Google Tag Manager, `GTM-5BWKMZM9`)**
The site now sends `app_store_click` (with `platform`), `whatsapp_click`, `phone_click`, `booking_cta_click` and `price_estimator_add`. In GTM add a Custom Event trigger and a GA4 event tag for each, publish, then mark the important ones as key events in GA4.

A store click is **not** an install or a booking. Track installs in Play Console and App Store Connect, and confirmed pickups in your order system.

## 11. Please verify

1. **Phone**: the site says +91 95445 **00084**; the van and video show **00034**.
2. Under Garments is priced at ₹1 (earlier ₹10).
3. Opening hours: three versions existed, so none are shown.
4. "All over Kerala": confirm real coverage outside the five Kochi areas.
5. 50% first-order offer terms.
6. Same-day cut-off time, and turnaround for dry cleaning and bulky items.
7. Service wording to confirm: curtains can be taken down and bagged, shoes go in a separate bag, dry cleaning is quoted by phone, routine bulk linen pickups.
8. Google Business Profile link (add it to the business structured data), and keep its name, address and phone identical to the site.
9. Real facility and team photos. `facility.webp` looks possibly AI-generated; service pages use stock photos (`PHOTO-CREDITS.md`).
10. Malayalam paragraph: have a native reader check it.
11. Which extra localities you collect from, before any new area page.

## Update 21 December: location pages, Kochi page, estimator

**From the Search Console export (19 Dec, 28 days):** 1,428 impressions went to the home page and 463 to `/laundry-service-kochi` (average position 10, 1.5% click rate). `/locations/palarivattom` had 130. The most-shown non-brand searches were "laundry near me" (122), "laundry service near me" (90) and "laundry pickup service near me" (17). Location names barely appear in queries, so the pages now carry the "near me" wording plus every sub-locality.

- **Five location pages redesigned**, no motion library: hero photo, all sub-localities (12-13 per area), a built-in price estimate, service cards with photos, local facts with source links, FAQs, photo credits. The only animation is a CSS fade-in as sections scroll into view.
- **Kochi page:** design untouched. Added every locality to the area cards, a "laundry near me" FAQ, a "Laundry near me in Kochi" section with two credited photos and source links.
- **Estimator:** the item dropdown is gone. It now has a Wash & Fold / Ironing switch, search, tabs, and one-tap Add with a stepper, with a total that stays in view. It is used on `/`, `/prices`, `/laundry-service-kochi` and the area pages.
- **Photos** (Wikimedia Commons, CC0 / CC BY / CC BY-SA) are credited on each page and in `PHOTO-CREDITS.md`. Pukkattupady has no photos of its own on Commons, so it shows nearby Ernakulam paddy fields; Kakkanad's second photo is Seaport-Airport Road near Tripunithra.
- **To verify:** the added localities (Kusumagiri, Seaport-Airport Road, Navodaya Junction, Vyttila, Panampilly Nagar, Padivattom, Aluva Metro Station, Aluva Manappuram, Eloor, Kunnathunad). Remove any you do not serve in `lib/locations.ts`.
