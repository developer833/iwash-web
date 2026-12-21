/**
 * Extra, area-specific content for the redesigned location pages: what the
 * area is like, which neighbouring places people search for, and sources a
 * reader can check. Localities themselves live in lib/locations.ts.
 *
 * Coverage rule: a locality listed here is one iWash is willing to collect
 * from. Confirm the list with operations before adding a name.
 */

export type AreaExtra = {
  /** Two short paragraphs about the place itself (not about iWash). */
  about: string[];
  /** Sources for the facts above and further reading. */
  sources: { label: string; href: string }[];
  /** Phrase used in "near me" copy, e.g. "near Infopark". */
  near: string;
  /** Services most relevant to people here, in order. */
  services: string[];
};

export const areaExtras: Record<string, AreaExtra> = {
  kakkanad: {
    about: [
      "Kakkanad is the eastern IT and administrative hub of Kochi. Infopark, the Cochin Special Economic Zone and the District Collectorate at Civil Station sit along Seaport-Airport Road, with apartment towers and rented homes spread between them.",
      "Most of our Kakkanad customers live in flats and shared homes close to where they work, so pickup slots usually cluster around mornings before work and evenings after it.",
    ],
    sources: [
      { label: "Kakkanad on Wikipedia", href: "https://en.wikipedia.org/wiki/Kakkanad" },
      { label: "Cochin Special Economic Zone on Wikipedia", href: "https://en.wikipedia.org/wiki/Cochin_Special_Economic_Zone" },
    ],
    near: "in Kakkanad",
    services: ["wash-and-fold", "ironing", "bedsheets-and-covers", "dry-cleaning", "express-laundry", "shoe-cleaning"],
  },
  infopark: {
    about: [
      "Infopark Kochi is an IT campus in Kakkanad with two phases and many companies, so people who work there live all around it: in flats at Kusumagiri and Chittethukara, in rented homes in Vazhakkala and Thrikkakara, and in PGs nearby.",
      "Shirts, trousers and formal wear are the most common requests from this side of Kochi, along with bed linen and towels from shared flats.",
    ],
    sources: [
      { label: "Infopark Kochi official website", href: "https://infopark.in" },
      { label: "Infopark Kochi on Wikipedia", href: "https://en.wikipedia.org/wiki/Infopark,_Kochi" },
    ],
    near: "near Infopark",
    services: ["ironing", "wash-and-fold", "dry-cleaning", "express-laundry", "bedsheets-and-covers", "shoe-cleaning"],
  },
  palarivattom: {
    about: [
      "Palarivattom is a busy junction in central Kochi, between Edappally and Kaloor, with a Kochi Metro station and a mix of apartments, shops and offices around it. Kadavanthra, Vyttila and Panampilly Nagar are a short drive south.",
      "Households here tend to send regular family laundry, plus shirts and sarees for ironing, and bed linen from apartments without space to dry it.",
    ],
    sources: [
      { label: "Palarivattom on Wikipedia", href: "https://en.wikipedia.org/wiki/Palarivattom" },
      { label: "Kochi Metro Rail Limited", href: "https://kochimetro.org" },
    ],
    near: "in Palarivattom",
    services: ["wash-and-fold", "ironing", "apparel", "bedsheets-and-covers", "dry-cleaning", "curtain-cleaning"],
  },
  aluva: {
    about: [
      "Aluva sits on the banks of the Periyar river at the northern edge of Kochi, and its Kochi Metro station is the northern terminus of the metro line. Many people who live here commute south to Edappally, Kaloor and Kakkanad for work.",
      "Families and long-commute households use pickup so that washing and ironing do not have to fit into a day that already starts early and ends late.",
    ],
    sources: [
      { label: "Aluva on Wikipedia", href: "https://en.wikipedia.org/wiki/Aluva" },
      { label: "Periyar river on Wikipedia", href: "https://en.wikipedia.org/wiki/Periyar_(river)" },
    ],
    near: "in Aluva",
    services: ["wash-and-fold", "ironing", "bedsheets-and-covers", "blankets", "curtain-cleaning", "dry-cleaning"],
  },
  pukkattupady: {
    about: [
      "Pukkattupady lies in the Kizhakkambalam and Kunnathunad side of Ernakulam district, a quieter residential belt of independent homes within reach of Infopark and the SEZ.",
      "Shops and laundries are further apart here than in the city, so collection from the door saves the most time for households and workers who rent rooms nearby.",
    ],
    sources: [
      { label: "Pukkattupady on Wikipedia", href: "https://en.wikipedia.org/wiki/Pukkattupady" },
      { label: "Kizhakkambalam on Wikipedia", href: "https://en.wikipedia.org/wiki/Kizhakkambalam" },
    ],
    near: "in Pukkattupady",
    services: ["wash-and-fold", "ironing", "bedsheets-and-covers", "blankets", "carpet-cleaning", "shoe-cleaning"],
  },
};

export const kochiSources = [
  { label: "Kochi on Wikipedia", href: "https://en.wikipedia.org/wiki/Kochi" },
  { label: "Ernakulam district on Wikipedia", href: "https://en.wikipedia.org/wiki/Ernakulam_district" },
  { label: "Kochi Metro Rail Limited", href: "https://kochimetro.org" },
  { label: "Infopark Kochi", href: "https://infopark.in" },
];

export const kochiPhotos = [
  { src: "/service-photos/ironing-2.webp", alt: "Pressed tops on white hangers along a display rail", focal: "50% 50%" },
  { src: "/service-photos/bedsheets-and-covers-1.webp", alt: "Soft cream bed linen, freshly washed and folded back", focal: "50% 55%" },
];
