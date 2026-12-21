/** Customer-specific landing pages. Same truthfulness rule as the rest of the site. */

export type Audience = {
  slug: string;
  name: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  needs: { title: string; text: string }[];
  pricing: string;
  services: string[];
  guides: string[];
  faqs: { q: string; a: string }[];
  /** WhatsApp message. */
  enquiry: string;
};

export const audiences: Audience[] = [
  {
    slug: "laundry-for-professionals",
    name: "Professionals",
    title: "Laundry for IT Professionals in Kochi",
    description: "Doorstep laundry and ironing for professionals in Kochi, Kakkanad and Infopark. Office wear pressed and returned. Free 2-day delivery.",
    heading: "Laundry for IT professionals in Kochi",
    intro: "Long days and shared balconies leave little room for washing. Book a slot around your shift and get office wear back ready to hang.",
    needs: [
      { title: "A week of shirts", text: "Send them together for ironing, or for wash and fold, and choose one each morning." },
      { title: "Odd hours", text: "Pick the pickup slot in the app that fits your commute or work-from-home day." },
      { title: "The one-off event", text: "Blazers and occasion wear can be dry cleaned, quoted before pickup." },
    ],
    pricing: "Each item has its own rate with GST included. Standard delivery is free and takes 2 days; next-day and same-day are paid options.",
    services: ["ironing", "wash-and-fold", "dry-cleaning", "express-laundry"],
    guides: ["laundry-for-infopark-employees", "wash-and-fold-vs-wash-and-iron", "same-day-laundry-pickup-and-delivery-kochi"],
    faqs: [
      { q: "Do you collect around Infopark?", a: "Yes. We collect around Infopark and in Kakkanad, close to our facility in the Cochin Special Economic Zone." },
      { q: "Can I send only shirts for ironing?", a: "Yes. Ironing is a service on its own and is priced per item." },
    ],
    enquiry: "Hi iWash, I would like to book a laundry pickup from work or home.",
  },
  {
    slug: "laundry-for-students",
    name: "Students",
    title: "Laundry Service for Students in Kochi",
    description: "Laundry pickup for students in Kochi with no washing machine. Per-item prices with GST and free 2-day delivery.",
    heading: "Laundry for students in Kochi",
    intro: "No machine, nowhere to dry and exams next week. Send what you cannot manage and pay only for those items.",
    needs: [
      { title: "A small budget", text: "A small bag is a small bill, because every item is priced on its own." },
      { title: "Hostel timings", text: "Choose a pickup slot that fits your gate hours." },
      { title: "Heavy things", text: "Bedsheets, towels and blankets are the hardest to wash in a bathroom bucket." },
    ],
    pricing: "Check any item on the price list before you send it. Standard delivery is free and takes 2 days.",
    services: ["wash-and-fold", "bedsheets-and-covers", "bath-linen", "shoe-cleaning"],
    guides: ["laundry-for-students-and-pg-residents", "affordable-laundry-for-bachelors-kochi"],
    faqs: [
      { q: "Do I need to count my clothes?", a: "No. The bill is based on the items received and checked." },
      { q: "Is there a student discount?", a: "There is no separate student rate. New customers get 50% off their first order in the app." },
    ],
    enquiry: "Hi iWash, I am a student and would like to book a laundry pickup.",
  },
  {
    slug: "laundry-for-hostels",
    name: "Hostels & PGs",
    title: "Laundry for Hostels and PGs in Kochi",
    description: "Regular laundry pickup for hostels and paying-guest homes in Kochi: resident clothes and linen, priced per item with GST.",
    heading: "Laundry for hostels and PGs in Kochi",
    intro: "Residents' clothes, bed linen and towels, collected from your building so there are no queues for a shared machine.",
    needs: [
      { title: "Linen for every bed", text: "Sheets, pillow covers and towels washed, dried and folded." },
      { title: "Residents' own laundry", text: "Per-item pricing makes each person's share easy to work out." },
      { title: "A fixed rhythm", text: "Call or email us with how much and how often, and we will arrange a routine pickup." },
    ],
    pricing: "Items are priced individually with GST. For regular or bulk volumes, contact us to discuss your requirement.",
    services: ["bedsheets-and-covers", "bath-linen", "blankets", "wash-and-fold"],
    guides: ["laundry-for-students-and-pg-residents", "how-often-to-wash-bedsheets-and-blankets"],
    faqs: [
      { q: "Can you collect on fixed days?", a: "Tell us the days you have in mind and we will confirm what we can arrange." },
      { q: "Can residents book for themselves?", a: "Yes. Any resident can book their own pickup in the iWash app." },
    ],
    enquiry: "Hi iWash, I would like to enquire about laundry for our hostel or PG.",
  },
  {
    slug: "laundry-for-businesses",
    name: "Businesses",
    title: "Commercial and Bulk Laundry Service in Kochi",
    description: "Commercial laundry in Kochi for guest houses, hotels, salons and clinics. Regular pickup of linen and uniforms. Ask for details.",
    heading: "Commercial and bulk laundry in Kochi",
    intro: "Linen and uniforms for guest houses, hotels, salons, clinics and offices, collected and returned on a schedule you agree with us.",
    needs: [
      { title: "Hotels and guest houses", text: "Bedsheets, covers, towels, blankets and curtains from your rooms." },
      { title: "Salons and clinics", text: "Towels, linen and staff uniforms. Tell us about any special handling your items need before the first pickup." },
      { title: "Offices and teams", text: "Uniforms and pantry linen on a regular pickup." },
    ],
    pricing: "Send us your item types, approximate volume and frequency. We will confirm the pricing and turnaround for your requirement before you start.",
    services: ["bedsheets-and-covers", "bath-linen", "curtain-cleaning", "carpet-cleaning"],
    guides: ["choose-a-laundry-service-kochi", "per-item-vs-per-kg-laundry-pricing"],
    faqs: [
      { q: "How do we get started?", a: "Call, email or WhatsApp us with your item types, volume and how often you need pickup." },
      { q: "Where is the laundry done?", a: "At our own facility in the Cochin Special Economic Zone, Kakkanad." },
    ],
    enquiry: "Hi iWash, I would like to enquire about laundry for my business.",
  },
];

export function getAudience(slug: string) {
  return audiences.find((a) => a.slug === slug)!;
}
