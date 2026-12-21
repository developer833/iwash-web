/**
 * Guides for /blog. To add one, add an entry here; the index, sitemap, llms.txt
 * and proxy pick it up.
 *
 * Paragraphs support [text](/path) links. Do not type prices or delivery charges:
 * link to the price list, which is live.
 */

export type Section = { h: string; p: string[]; list?: string[] };

export type Article = {
  slug: string;
  title: string;
  /** Meta description, under 160 characters. */
  description: string;
  date: string;
  sections: Section[];
  related: string[];
};

const date = "2026-12-20";

export const articles: Article[] = [
  {
    slug: "laundry-service-cost-kochi",
    title: "How much does laundry service cost in Kochi?",
    description: "What decides a laundry bill in Kochi: per-item rates, service type, bulky items and delivery speed. With iWash's live price list.",
    date,
    sections: [
      { h: "The four things that decide your bill", p: ["Laundry shops in Kochi charge either by weight or by item. iWash charges per item, so the bill depends on what you send rather than on how heavy the bag is."], list: ["The items: a shirt, a saree and a comforter each have their own rate.", "The service: wash and fold and ironing are priced separately.", "Bulky items: carpets and curtains are priced per kilogram.", "Delivery speed: standard delivery is free; next-day and same-day cost extra."] },
      { h: "Where to see current rates", p: ["Rates change, so this guide does not copy them. The [iWash price list](/prices) is read from the same system that bills orders, and every price includes GST. The [estimator](/prices#estimate) adds up a sample bag for you."] },
      { h: "Ways to keep the cost down", p: ["Send only what you cannot easily do at home, choose [ironing only](/services/ironing) for clothes you have already washed, and use standard delivery when nothing is urgent. New customers get 50% off their first order in the app."] },
    ],
    related: ["per-item-vs-per-kg-laundry-pricing", "wash-and-fold-vs-wash-and-iron"],
  },
  {
    slug: "how-laundry-pickup-and-delivery-works-kochi",
    title: "How laundry pickup and delivery works in Kochi",
    description: "From booking a slot to getting clothes back: how doorstep laundry pickup and delivery works with iWash in Kochi.",
    date,
    sections: [
      { h: "Book a slot", p: ["Open the iWash app, choose what you need and pick a pickup time. If you would rather talk, call us. See [how to book in the app](/blog/how-to-book-laundry-pickup-iwash-app)."] },
      { h: "Hand over at the door", p: ["Put your laundry in a bag and give it to the driver. You do not need to count it first: the bill is based on the items received and checked at our facility."] },
      { h: "Cleaning and return", p: ["Items are sorted and inspected, then washed, pressed or folded at our own facility in the Cochin Special Economic Zone. Standard delivery is free and takes 2 days, with paid next-day and same-day options."] },
      { h: "Where we collect", p: ["We collect in [Kakkanad](/locations/kakkanad), around [Infopark](/locations/infopark), and in [Palarivattom](/locations/palarivattom), [Aluva](/locations/aluva) and [Pukkattupady](/locations/pukkattupady). The [Kochi laundry page](/laundry-service-kochi) has the full picture."] },
    ],
    related: ["how-to-book-laundry-pickup-iwash-app", "choose-a-laundry-service-kochi"],
  },
  {
    slug: "per-item-vs-per-kg-laundry-pricing",
    title: "Per-item vs per-kg laundry pricing",
    description: "How per-item and per-kilogram laundry pricing differ, when each works out well, and how iWash charges.",
    date,
    sections: [
      { h: "Per kilogram", p: ["You pay for the weight of the bag. It is simple and can suit large loads of light clothing, but heavy items such as jeans and towels push the weight up, and you cannot tell the cost of one garment."] },
      { h: "Per item", p: ["Each piece has its own rate. You know the cost before you send it, the bill can be checked line by line, and a shared household can split it fairly."] },
      { h: "How iWash charges", p: ["iWash prices per item, with GST included. A few bulky items, such as [carpets](/services/carpet-cleaning) and [curtains](/services/curtain-cleaning), are priced per kilogram. There are no per-kg packages or subscriptions on the website; the [price list](/prices) shows every current rate."] },
    ],
    related: ["laundry-service-cost-kochi"],
  },
  {
    slug: "affordable-laundry-for-bachelors-kochi",
    title: "Affordable laundry for bachelors in Kochi",
    description: "Living alone in Kochi without a washing machine? How to keep laundry affordable with per-item pricing and doorstep pickup.",
    date,
    sections: [
      { h: "What usually goes wrong", p: ["A single room rarely has space to dry clothes, and weekends disappear into washing. Buying a machine makes little sense if you may move within a year."] },
      { h: "Keep the bill small", p: ["Per-item pricing means a small bag costs a small amount. Mix services: wash small everyday things yourself, and send shirts for [ironing](/services/ironing) and bed linen for [washing](/services/bedsheets-and-covers)."], list: ["Send once a week rather than in a rush.", "Use free standard delivery.", "Check the rate on the price list before sending an unusual item."] },
      { h: "Shared flats", p: ["Because every item is listed, flatmates can see who sent what. See [laundry for students](/laundry-for-students) and [for professionals](/laundry-for-professionals)."] },
    ],
    related: ["laundry-for-students-and-pg-residents", "laundry-service-cost-kochi"],
  },
  {
    slug: "laundry-for-infopark-employees",
    title: "Laundry services for Infopark employees",
    description: "Fitting laundry around an Infopark work week: pickup slots, pressed office wear and delivery back to your door.",
    date,
    sections: [
      { h: "Plan around the work week", p: ["Pick a pickup slot that matches your commute or a work-from-home day. With standard delivery taking 2 days, a bag sent early in the week is back well before the weekend."] },
      { h: "Office wear", p: ["Shirts and trousers can go for [ironing only](/services/ironing) or [wash and fold](/services/wash-and-fold). Blazers and occasion wear can be [dry cleaned](/services/dry-cleaning) on quotation."] },
      { h: "Close to our facility", p: ["Our laundry is in the Cochin Special Economic Zone in Kakkanad, a short distance from Infopark. See [laundry pickup near Infopark](/locations/infopark)."] },
    ],
    related: ["how-laundry-pickup-and-delivery-works-kochi", "laundry-for-busy-families"],
  },
  {
    slug: "laundry-during-kerala-monsoon",
    title: "How to manage laundry during Kerala's monsoon",
    description: "Drying clothes in the monsoon: how to avoid musty smells and mildew, and when to send laundry out.",
    date,
    sections: [
      { h: "Why clothes smell", p: ["Fabric that stays damp for many hours grows mildew, which causes the sour smell that survives ironing."] },
      { h: "At home", p: ["Small habits help."], list: ["Wash smaller loads so each piece has room to dry.", "Run an extra spin before hanging.", "Dry under a fan with space between garments.", "Never fold or store anything that still feels cool or damp.", "Do not leave wet towels in a heap."] },
      { h: "When to send it out", p: ["Thick items are the hardest to dry indoors. Consider sending [towels](/services/bath-linen), [bedsheets](/services/bedsheets-and-covers) and [blankets](/services/blankets), and muddy [shoes](/services/shoe-cleaning)."] },
    ],
    related: ["how-often-to-wash-bedsheets-and-blankets"],
  },
  {
    slug: "wash-and-fold-vs-wash-and-iron",
    title: "Wash and fold vs wash and iron",
    description: "Wash and fold or pressing: which clothes need which, and how to choose without paying for what you don't need.",
    date,
    sections: [
      { h: "Wash and fold", p: ["Clothes are washed, dried and folded. It suits T-shirts, night wear, towels, bed linen and most home clothes. See [wash and fold](/services/wash-and-fold)."] },
      { h: "Ironing", p: ["Pressing removes creases and finishes collars and pleats. It suits office shirts, trousers, kurtas and sarees. [Ironing](/services/ironing) can be booked on its own for clothes you have already washed."] },
      { h: "Choosing", p: ["Ask one question of each garment: will anyone notice creases? If yes, have it pressed. If you want something both washed and pressed, say so when you book or call us. Rates for each are on the [price list](/prices)."] },
    ],
    related: ["laundry-service-cost-kochi", "dry-cleaning-vs-regular-washing"],
  },
  {
    slug: "dry-cleaning-vs-regular-washing",
    title: "Dry cleaning vs regular washing",
    description: "What dry cleaning is, which garments need it, how to read care labels and when ordinary washing is fine.",
    date,
    sections: [
      { h: "The difference", p: ["Washing uses water and detergent. Dry cleaning uses solvents instead of water, which avoids the swelling, shrinking and loss of shape that water can cause in some fabrics."] },
      { h: "Read the label", p: ["A circle on the care label means professional cleaning. A tub of water means it can be washed. A crossed-out tub means do not wash it in water."] },
      { h: "Usually dry cleaned", p: ["Structured garments and delicate pieces:"], list: ["Suits, blazers and sherwanis", "Heavily embellished sarees and gowns", "Many silk and wool garments"] },
      { h: "With iWash", p: ["[Dry cleaning](/services/dry-cleaning) is priced by quotation. Call us with the garments and we give you the price before pickup."] },
    ],
    related: ["care-for-silk-sarees-and-expensive-clothing"],
  },
  {
    slug: "choose-a-laundry-service-kochi",
    title: "How to choose a laundry service in Kochi",
    description: "A checklist for comparing laundry services in Kochi: pricing, where washing happens, pickup, turnaround and missing items.",
    date,
    sections: [
      { h: "Questions worth asking", p: ["Ask any laundry, including us, these before handing over your clothes."], list: ["Is the full price list published, and does it include GST?", "Is the washing done in their own facility or sent elsewhere?", "Are items checked and recorded when received?", "Do they collect from your address?", "What is the standard turnaround, and what does faster cost?", "Who do you call if something is wrong?"] },
      { h: "How iWash answers", p: ["Our [prices](/prices) are public with GST included, washing happens in our own Kakkanad facility, items are inspected before washing, standard delivery is free and takes 2 days, and you can [call us](/contact)."] },
    ],
    related: ["how-laundry-pickup-and-delivery-works-kochi", "laundry-service-cost-kochi"],
  },
  {
    slug: "laundry-for-students-and-pg-residents",
    title: "Laundry for students and PG residents",
    description: "No washing machine in your hostel or PG? How students in Kochi can manage laundry with pickup and per-item pricing.",
    date,
    sections: [
      { h: "Know your building's rules", p: ["Some hostels limit where clothes can be dried or when visitors can come to the gate. Choose a pickup slot that fits those hours."] },
      { h: "Label and separate", p: ["Keep your own bag, and keep new dark clothes separate and mention them at handover, as dyes can run."] },
      { h: "Spend less", p: ["Per-item bills mean you only pay for what you send. Check the [price list](/prices), use free standard delivery, and see [laundry for students](/laundry-for-students) and [for hostels](/laundry-for-hostels)."] },
    ],
    related: ["affordable-laundry-for-bachelors-kochi"],
  },
  {
    slug: "how-often-to-wash-bedsheets-and-blankets",
    title: "How often should you wash bedsheets and blankets?",
    description: "Sensible washing intervals for bedsheets, pillow covers, towels, blankets and comforters in a humid climate.",
    date,
    sections: [
      { h: "A practical schedule", p: ["In Kerala's humidity, lean towards the shorter interval."], list: ["Bedsheets and pillow covers: once a week, or at least every two weeks.", "Bath towels: after three or four uses.", "Blankets: every one to two months in regular use.", "Comforters and quilts: every few months, sooner without a cover.", "Curtains: every three to six months."] },
      { h: "Wash sooner if", p: ["Someone has been ill, there are pets on the bed, or the item smells musty after storage."] },
      { h: "Bulky items", p: ["Home machines struggle with large bedding. Send [bedsheets and covers](/services/bedsheets-and-covers) or [blankets and comforters](/services/blankets) with your other laundry."] },
    ],
    related: ["laundry-during-kerala-monsoon"],
  },
  {
    slug: "same-day-laundry-pickup-and-delivery-kochi",
    title: "Same-day laundry pickup and delivery in Kochi",
    description: "When you need laundry back fast in Kochi: iWash's next-day and same-day paid options, and what to check before booking.",
    date,
    sections: [
      { h: "The three speeds", p: ["Standard delivery is free and takes 2 days. Next-day and same-day delivery are paid options, with the current charges on the [price list](/prices). More on the [express laundry page](/services/express-laundry)."] },
      { h: "Before you rely on same day", p: ["Call us first. Whether a same-day order is possible depends on when it is collected, your address and what you send. Bulky or delicate items may need longer."] },
      { h: "Make it quicker", p: ["Book early, have the bag ready at the slot, and send only the urgent pieces at the faster speed."] },
    ],
    related: ["how-laundry-pickup-and-delivery-works-kochi"],
  },
  {
    slug: "care-for-silk-sarees-and-expensive-clothing",
    title: "Caring for silk sarees and costly clothes",
    description: "Storing, airing and cleaning silk sarees, zari and formal wear so they last, especially in a humid climate.",
    date,
    sections: [
      { h: "After wearing", p: ["Air the garment in shade before putting it away. Blot spills; do not rub. Avoid spraying perfume directly onto silk or zari."] },
      { h: "Storage", p: ["Small steps prevent most damage."], list: ["Wrap silk in a cotton cloth, not plastic.", "Refold along different lines every few months.", "Keep out of sunlight and damp cupboards."] },
      { h: "Cleaning", p: ["Do not machine wash silk sarees or embellished pieces. Ask for [dry cleaning](/services/dry-cleaning), and point out stains and what they are when you hand the garment over."] },
    ],
    related: ["dry-cleaning-vs-regular-washing"],
  },
  {
    slug: "laundry-for-busy-families",
    title: "Why professional laundry helps busy families",
    description: "Where a family's laundry time goes, what is worth sending out, and how to set a routine with doorstep pickup.",
    date,
    sections: [
      { h: "The hidden hours", p: ["Washing is only part of the job. Hanging, bringing in ahead of rain, ironing and folding take most of the time."] },
      { h: "What to send first", p: ["Start with what takes longest at home: bed linen, towels, curtains and school or office wear for ironing. See [wash and fold](/services/wash-and-fold) and [ironing](/services/ironing)."] },
      { h: "Make it routine", p: ["Choose one pickup day each week. With free 2-day delivery, clothes return the same week."] },
    ],
    related: ["how-often-to-wash-bedsheets-and-blankets"],
  },
  {
    slug: "how-to-book-laundry-pickup-iwash-app",
    title: "How to book a laundry pickup with the iWash app",
    description: "Step by step: download the iWash app on Android or iPhone, book a pickup slot and hand over your laundry.",
    date,
    sections: [
      { h: "Steps", p: ["Booking takes a few taps."], list: ["Download the app from Google Play or the App Store.", "Create your account.", "Choose your services and confirm your address.", "Pick a pickup time slot and a delivery speed.", "Hand your bag to the driver."] },
      { h: "First order offer", p: ["New customers get 50% off their first order when they book in the app. [Get the app](/download)."] },
      { h: "No app?", p: ["Call or WhatsApp us instead; details are on the [contact page](/contact)."] },
    ],
    related: ["how-laundry-pickup-and-delivery-works-kochi"],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug) ?? null;
}
