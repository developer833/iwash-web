/**
 * Content and design choices for the /services/[slug] pages.
 *
 * Every page picks its own combination of hero, problem/solution story and
 * bento layout, plus an illustration, so no two look alike. All share one colour theme.
 *
 * Copy rule: only say what the business already states elsewhere on the site.
 * No turnaround promises, temperatures, chemicals, guarantees or ratings.
 *
 * Photos are stock images (see PHOTO-CREDITS.md). Their alt text describes
 * what is in the picture and never presents it as iWash staff or premises.
 */

import type { Photo } from "@/lib/assets";
import type { ServiceType } from "@/lib/format";

export type HeroVariant = "expand" | "split" | "cover" | "curtains" | "strip" | "layers";
export type StoryVariant = "pinned" | "wipe" | "index" | "stack" | "sideways" | "chapters";
export type BentoLayout = "a" | "b" | "c" | "d";

export type PriceRule =
  | { kind: "category"; category: string; extra?: string[] }
  | { kind: "names"; names: string[]; service: ServiceType }
  | { kind: "match"; pattern: string }
  | { kind: "delivery" }
  | { kind: "quote" };

/** One colour theme for every service page. accent: text on white. glow: text on dark. deep: dark fill. tint: pale fill. */
export const servicePalette = { accent: "#0e7490", glow: "#a5f3fc", deep: "#083344", tint: "#e9fbfd" };

export type ServicePage = {
  slug: string;
  name: string;
  /** <title> before the "| iWash Laundry" suffix. */
  title: string;
  description: string;
  hero: HeroVariant;
  story: StoryVariant;
  bento: { layout: BentoLayout; caption: string; fact: { value: string; label: string }; send: string[]; care: string[] };
  bentoFirst?: boolean;
  /** One giant word used by some heroes and stories. */
  word: string;
  headline: [string, string];
  intro: string;
  storyTitle: string;
  pairs: { problem: string; detail: string; solution: string; answer: string }[];
  marquee: string[];
  band: string;
  photos: [Photo, Photo, Photo];
  price: PriceRule;
  faqs: { q: string; a: string }[];
  related: string[];
};

function shot(slug: string, n: 1 | 2 | 3, width: number, height: number, alt: string, focal = "50% 50%"): Photo {
  return { id: `${slug}-${n}`, src: `/service-photos/${slug}-${n}.webp`, alt, focal, ratio: width / height, brief: "Stock photo." };
}

const book = (what: string) => ({
  q: `How do I book ${what}?`,
  a: "Download the iWash app from Google Play or the App Store, choose a pickup time slot and confirm your address. You can also call us to book.",
});

const itemised = {
  q: "How is the bill worked out?",
  a: "Per item, with GST included. The bill is based on the items we actually receive and check, not on an estimate made at your door.",
};

const reach = {
  q: "Do you collect from my area?",
  a: "We collect from your door in Kochi, including Kakkanad, Infopark, Palarivattom, Aluva and Pukkattupady, and serve the rest of Kerala too. Call us if you are not sure.",
};

export const servicePages: ServicePage[] = [
  {
    slug: "wash-and-fold",
    name: "Wash & Fold",
    title: "Wash and Fold Laundry Service in Kochi",
    description: "Wash and fold laundry in Kochi with doorstep pickup. Everyday clothes sorted, washed, dried and folded, priced per item with GST.",
    hero: "expand",
    story: "pinned",
    bento: {
      layout: "a",
      caption: "Sorted first, then washed and dried.",
      fact: { value: "1 bag", label: "Hand it over at the door. No counting needed before we arrive." },
      send: ["Shirts", "T-shirts", "Jeans", "Churidars", "Night wear", "Kids wear", "Lungis", "Bedsheets", "Towels"],
      care: ["Sorted and inspected on the table", "Washed and dried at our facility", "Folded flat", "Packed and brought back"],
    },
    word: "Fresh",
    headline: ["Wash & fold,", "without the weekend."],
    intro: "Hand over your everyday laundry at the door. It comes back washed, dried, folded and ready for the shelf.",
    storyTitle: "Laundry day, solved",
    pairs: [
      {
        problem: "The pile keeps growing",
        detail: "A busy week turns one basket into three, and Sunday disappears into washing.",
        solution: "Book a slot and hand it over",
        answer: "Pick a pickup time in the app. We collect from your door, so the pile leaves the house the day you choose.",
      },
      {
        problem: "Nowhere to dry it",
        detail: "Damp days and small balconies leave clothes hanging around the home.",
        solution: "Washed and dried for you",
        answer: "Your load is washed and dried at our own facility in the Cochin Special Economic Zone, not on your balcony.",
      },
      {
        problem: "Folding never gets done",
        detail: "Clean clothes end up living on the chair.",
        solution: "Back folded and packed",
        answer: "Everything is folded flat and packed, so it goes straight from the bag into the cupboard.",
      },
    ],
    marquee: ["Sort", "Wash", "Dry", "Fold", "Deliver"],
    band: "Put away, not piled up.",
    photos: [
      shot("wash-and-fold", 1, 1700, 1133, "A neat stack of folded cotton clothes in grey, navy, red and green."),
      shot("wash-and-fold", 2, 1700, 1133, "A row of front-loading washing machines."),
      shot("wash-and-fold", 3, 1100, 1650, "Hands folding a clean checked garment on a bed."),
    ],
    price: { kind: "names", service: "wash-fold", names: ["Shirt", "T-Shirt", "Pants", "Jeans", "Churidar Top", "Saree", "Bedsheet (Double)", "Bath Towel"] },
    faqs: [
      book("a wash and fold pickup"),
      itemised,
      { q: "What if one piece needs special care?", a: "Mention it when you hand over the bag, or call us. Every item is inspected before it is washed." },
    ],
    related: ["ironing", "bath-linen", "bedsheets-and-covers"],
  },
  {
    slug: "ironing",
    name: "Ironing",
    title: "Ironing and Steam Press Service in Kochi",
    description: "Steam ironing with doorstep pickup in Kochi. Shirts, trousers, kurtas and sarees pressed and returned ready to wear, priced per item.",
    hero: "split",
    story: "wipe",
    bento: {
      layout: "b",
      caption: "Steam pressed and finished by hand.",
      fact: { value: "Iron only", label: "Already washed at home? Send clothes just for pressing." },
      send: ["Shirts", "Trousers", "Sarees", "Kurtas", "Blazers", "Blouses", "Shawls", "Dhotis"],
      care: ["Checked on arrival", "Steam pressed", "Finished and packed", "Delivered to your door"],
    },
    word: "Crisp",
    headline: ["Pressed,", "and ready to wear."],
    intro: "Send clean clothes that are not ready to wear. They come back steam pressed, so your mornings start at the wardrobe and not the ironing board.",
    storyTitle: "From creased to crisp",
    pairs: [
      {
        problem: "Ten minutes you don't have",
        detail: "Ironing one shirt before work is how mornings start late.",
        solution: "A week of shirts at once",
        answer: "Send them together and hang them up pressed. Each morning, you just choose one.",
      },
      {
        problem: "Sarees take real effort",
        detail: "Long drapes and delicate borders are awkward on a small board at home.",
        solution: "Pressed and finished for you",
        answer: "Sarees, kurtas and formal wear are steamed and pressed as part of the ironing service.",
      },
      {
        problem: "Clean, but still unwearable",
        detail: "You did the wash. The creases are what's left.",
        solution: "Book ironing on its own",
        answer: "There is no need to buy a wash you don't want. Choose ironing and we collect and return just the same.",
      },
    ],
    marquee: ["Steam", "Press", "Finish", "Pack"],
    band: "Sharp collars, calm mornings.",
    photos: [
      shot("ironing", 1, 1700, 1133, "A row of white collared shirts hanging on a rail in sunlight."),
      shot("ironing", 2, 1700, 1133, "Pressed tops on white hangers along a display rail."),
      shot("ironing", 3, 1700, 956, "A steam iron resting on an ironing board."),
    ],
    price: { kind: "names", service: "ironing-only", names: ["Shirt", "T-Shirt", "Pants", "Jeans", "Churidar Top", "Saree", "Long Kurta", "Blazer"] },
    faqs: [book("an ironing pickup"), itemised, { q: "Can I send only ironing?", a: "Yes. Ironing is a service on its own, collected and returned the same way as a laundry order." }],
    related: ["wash-and-fold", "apparel", "dry-cleaning"],
  },
  {
    slug: "dry-cleaning",
    name: "Dry Cleaning",
    title: "Dry Cleaning with Pickup in Kochi",
    description: "Dry cleaning for suits and occasion wear in Kochi, collected from your door. Call iWash for a quote before pickup.",
    hero: "layers",
    story: "index",
    bento: {
      layout: "c",
      caption: "Suits and occasion wear, handled with care.",
      fact: { value: "Quote first", label: "Tell us the garments and know the price before pickup." },
      send: ["Suits", "Blazers", "Occasion sarees", "Gowns", "Sherwanis", "Formal jackets"],
      care: ["Call us with your garments", "Agree the quote", "We collect from your door", "Returned to you"],
    },
    word: "Occasion",
    headline: ["Your best clothes,", "looked after."],
    intro: "Suits and occasion wear need more than a home wash. Call us for a quote and we collect them from your door.",
    storyTitle: "For the pieces you can't risk",
    pairs: [
      {
        problem: "The label says dry clean only",
        detail: "A home wash can ruin the shape of a good jacket.",
        solution: "Send it for dry cleaning",
        answer: "Call us with what you have. We quote for it and arrange the pickup.",
      },
      {
        problem: "No time to visit the shop",
        detail: "Dropping off and picking up means two trips through traffic.",
        solution: "Collected and returned",
        answer: "We pick up from your door and bring it back to the same door, like any other order.",
      },
      {
        problem: "Surprise charges",
        detail: "You only find out the price when you collect.",
        solution: "A quote up front",
        answer: "Dry cleaning is priced by quote, agreed with you on the phone before we collect.",
      },
    ],
    marquee: ["Suits", "Gowns", "Blazers", "Occasion wear"],
    band: "Ready when the invitation arrives.",
    photos: [
      shot("dry-cleaning", 1, 1700, 1134, "A man adjusting the jacket of a dark three-piece suit.", "50% 30%"),
      shot("dry-cleaning", 2, 1100, 1650, "A white wedding gown hanging beside a window.", "50% 20%"),
      shot("dry-cleaning", 3, 1100, 1649, "A man in a tailored blue suit and bow tie.", "50% 25%"),
    ],
    price: { kind: "quote" },
    faqs: [
      { q: "How much does dry cleaning cost?", a: "It depends on the garment, so it is priced by quote. Call us before you book." },
      reach,
      { q: "Can I send dry cleaning with my laundry?", a: "Yes. Tell us when you call and we will collect everything together." },
    ],
    related: ["ironing", "apparel", "shoe-cleaning"],
  },
  {
    slug: "inner-wear",
    name: "Inner Wear",
    title: "Innerwear and Socks Laundry in Kochi",
    description: "Gentle, hygienic washing for innerwear and everyday basics, collected from your door in Kochi and priced per item.",
    hero: "strip",
    story: "stack",
    bentoFirst: true,
    bento: {
      layout: "d",
      caption: "The small things, counted and cared for.",
      fact: { value: "Gentle", label: "Washing for the things worn closest to your skin." },
      send: ["Vests", "Under garments", "Socks", "Handkerchiefs", "Cotton basics"],
      care: ["Counted when received", "Gently washed", "Dried", "Folded and packed"],
    },
    word: "Basics",
    headline: ["The little things,", "done properly."],
    intro: "Vests, socks and everyday basics, washed gently and returned folded with the rest of your order.",
    storyTitle: "Small items, real hassle",
    pairs: [
      {
        problem: "Socks go missing",
        detail: "One goes in, none comes out. Sound familiar?",
        solution: "Billed on what we receive",
        answer: "Items are checked in when they arrive, so there is a record of what you sent.",
      },
      {
        problem: "Daily wear wears out",
        detail: "Harsh scrubbing is hard on soft cotton and elastic.",
        solution: "Gentle washing",
        answer: "Innerwear and basics are washed gently and hygienically as their own item type.",
      },
      {
        problem: "It never feels worth a trip",
        detail: "Small items pile up because no one wants to carry them anywhere.",
        solution: "Add them to the same bag",
        answer: "Send them along with your other laundry in one pickup.",
      },
    ],
    marquee: ["Vests", "Socks", "Cottons", "Basics"],
    band: "Matched, folded, home.",
    photos: [
      shot("inner-wear", 1, 1700, 1133, "Colourful socks pegged on a washing line against a blue sky."),
      shot("inner-wear", 3, 1700, 1133, "White cotton tops on hangers along a rail."),
      shot("inner-wear", 2, 1100, 1562, "A pair of soft socks with hearts pegged on a string.", "50% 58%"),
    ],
    price: { kind: "category", category: "Inner Wear", extra: ["Socks", "Hand Kerchief"] },
    faqs: [book("a pickup that includes innerwear"), itemised, reach],
    related: ["wash-and-fold", "apparel", "bath-linen"],
  },
  {
    slug: "apparel",
    name: "Apparel",
    title: "Clothing Laundry and Ironing in Kochi",
    description: "Laundry for shirts, trousers, kurtas, sarees and kidswear in Kochi. Priced per item with GST, collected from your door.",
    hero: "strip",
    story: "sideways",
    bento: {
      layout: "a",
      caption: "Every garment priced on its own.",
      fact: { value: "20+", label: "Kinds of clothing on our price list, from shirts to pattupavadas." },
      send: ["Shirts", "Jeans", "Sarees", "Kurtas", "Pattupavada", "Dhotis", "Pardhas", "Hoodies", "Kids wear"],
      care: ["Sorted by type", "Inspected", "Washed or pressed", "Folded or finished"],
    },
    word: "Wardrobe",
    headline: ["Your whole wardrobe,", "one pickup."],
    intro: "From office shirts to festival sarees, send what you wear and choose wash and fold or ironing for it.",
    storyTitle: "Different clothes, one plan",
    pairs: [
      {
        problem: "Every fabric wants something else",
        detail: "Denim, silk borders and school uniforms don't belong in one hurried load.",
        solution: "Sorted before washing",
        answer: "Garments are sorted and inspected on the table before anything goes into a machine.",
      },
      {
        problem: "Festival wear waits for months",
        detail: "After the function, the good clothes sit in a bag.",
        solution: "Send it the next morning",
        answer: "Book a pickup slot and let the sarees, kurtas and dhotis go out together.",
      },
      {
        problem: "Is it worth the price?",
        detail: "Bundled rates make it hard to know what you're paying for.",
        solution: "A clear rate per item",
        answer: "Each garment has its own listed price with GST included, shown before you book.",
      },
      {
        problem: "Children outgrow the schedule",
        detail: "Kids' clothes arrive in the basket faster than you can wash them.",
        solution: "Kidswear is on the list",
        answer: "Add children's clothes to the same order as yours.",
      },
    ],
    marquee: ["Sarees", "Shirts", "Kurtas", "Denim", "Dhotis"],
    band: "Dress for the day, not for the laundry.",
    photos: [
      shot("apparel", 1, 1700, 1133, "Cream and tan garments hanging on rails in a warmly lit room."),
      shot("apparel", 2, 1700, 1275, "Orange fabric with small mirror work and an embroidered border."),
      shot("apparel", 3, 1700, 1133, "A close view of coloured tops on wooden hangers."),
    ],
    price: { kind: "category", category: "Apparel" },
    faqs: [book("a clothing pickup"), itemised, { q: "Do you take sarees and traditional wear?", a: "Yes. Sarees, dhotis, pattupavadas, pardhas and more are on the price list." }],
    related: ["ironing", "wash-and-fold", "dry-cleaning"],
  },
  {
    slug: "carpet-cleaning",
    name: "Carpet Cleaning",
    title: "Carpet and Rug Cleaning in Kochi",
    description: "Carpet and rug cleaning in Kochi with pickup from your door. Deep cleaned and dried, priced per kilogram with GST.",
    hero: "cover",
    story: "sideways",
    bentoFirst: true,
    bento: {
      layout: "b",
      caption: "Rolled up, collected, returned.",
      fact: { value: "Per kg", label: "Carpets are priced by weight, with GST included." },
      send: ["Carpets", "Rugs", "Bath mats", "Table mats"],
      care: ["We collect it", "Deep cleaned", "Dried", "Brought back to your floor"],
    },
    word: "Underfoot",
    headline: ["Carpets,", "deep cleaned."],
    intro: "Too big for your machine and too heavy for your terrace. We pick up your carpets and rugs, clean and dry them, and bring them back.",
    storyTitle: "What the vacuum leaves behind",
    pairs: [
      {
        problem: "Dust sits deep",
        detail: "Vacuuming lifts the surface. The rest stays in the pile.",
        solution: "A deep clean",
        answer: "Carpets and rugs are deep cleaned, not just brushed over.",
      },
      {
        problem: "It won't fit any machine",
        detail: "Washing a carpet at home means buckets, a hose and a very long day.",
        solution: "Send it to us",
        answer: "We collect it from your door and clean it at our facility.",
      },
      {
        problem: "Drying takes forever",
        detail: "A half-dry carpet smells worse than a dusty one.",
        solution: "Returned dried",
        answer: "Your carpet is dried before it comes back to you.",
      },
    ],
    marquee: ["Carpets", "Rugs", "Mats", "Deep clean"],
    band: "Soft floors for bare feet.",
    photos: [
      shot("carpet-cleaning", 1, 1700, 1129, "The curled corner of a patterned woven rug."),
      shot("carpet-cleaning", 2, 1700, 1133, "Grey slippers on a thick cream rug."),
      shot("carpet-cleaning", 3, 1700, 1133, "A dog resting its chin on a patterned carpet.", "40% 45%"),
    ],
    price: { kind: "match", pattern: "carpet|mat" },
    faqs: [
      book("a carpet pickup"),
      { q: "How is carpet cleaning priced?", a: "Per kilogram, with GST included. The price list shows the current rate." },
      reach,
    ],
    related: ["curtain-cleaning", "blankets", "bedsheets-and-covers"],
  },
  {
    slug: "bedsheets-and-covers",
    name: "Bedsheets & Covers",
    title: "Bedsheet Laundry Service in Kochi",
    description: "Bedsheets, pillow covers and comforter covers washed with doorstep pickup in Kochi. Priced per item with GST.",
    hero: "curtains",
    story: "chapters",
    bento: {
      layout: "c",
      caption: "Fresh bedding, folded square.",
      fact: { value: "All sizes", label: "Single, double, queen and king are each on the price list." },
      send: ["Bedsheets", "Pillow covers", "Cushion covers", "Bed covers", "Comforter covers"],
      care: ["Checked in by size", "Washed", "Dried", "Folded and packed"],
    },
    word: "Rest",
    headline: ["Climb into", "a fresh bed."],
    intro: "Bedsheets, pillow covers and comforter covers washed, dried and folded, then delivered back ready to make up the bed.",
    storyTitle: "Better nights, less work",
    pairs: [
      {
        problem: "Big sheets, small machine",
        detail: "A double bedsheet tangles the whole load and comes out in a knot.",
        solution: "Washed at our facility",
        answer: "Send your linen to us and keep your machine for the small things.",
      },
      {
        problem: "Nowhere to spread them",
        detail: "One king sheet takes over the drying line.",
        solution: "Returned dry and folded",
        answer: "Sheets come back dried and folded, ready for the cupboard or straight onto the bed.",
      },
      {
        problem: "Guests tomorrow",
        detail: "Spare-room linen is always the thing you forgot.",
        solution: "Book a pickup tonight",
        answer: "Choose your slot in the app, or call us and tell us what you need.",
      },
    ],
    marquee: ["Sheets", "Pillow covers", "Cushions", "Bed covers"],
    band: "The best part of clean laundry.",
    photos: [
      shot("bedsheets-and-covers", 1, 1700, 1168, "An unmade bed with soft pale pink sheets and pillows."),
      shot("bedsheets-and-covers", 2, 1100, 1459, "A close view of a white pillow and creased white sheet."),
      shot("bedsheets-and-covers", 3, 1700, 1133, "A made bed with a striped pillow beside a small table."),
    ],
    price: { kind: "category", category: "Bedsheet and Covers" },
    faqs: [book("a bedsheet pickup"), itemised, reach],
    related: ["blankets", "bath-linen", "curtain-cleaning"],
  },
  {
    slug: "curtain-cleaning",
    name: "Curtain Cleaning",
    title: "Curtain Cleaning Service in Kochi",
    description: "Curtain cleaning in Kochi with doorstep pickup. Washed gently, dust removed and returned ready to hang.",
    hero: "curtains",
    story: "stack",
    bento: {
      layout: "d",
      caption: "Dust out, light in.",
      fact: { value: "Ready to hang", label: "Curtains come back washed with the dust removed." },
      send: ["Window curtains", "Door curtains", "Sheers", "Heavy drapes"],
      care: ["Take them down and bag them", "We collect", "Washed gently", "Returned ready to hang"],
    },
    word: "Daylight",
    headline: ["Let the light", "back in."],
    intro: "Curtains quietly collect dust for months. We wash them gently and return them ready to hang.",
    storyTitle: "The dust you stopped noticing",
    pairs: [
      {
        problem: "Curtains hold dust",
        detail: "They filter every breeze and keep what it carries.",
        solution: "Washed with dust removed",
        answer: "Curtains are washed gently to take the dust out of the fabric.",
      },
      {
        problem: "Heavy when wet",
        detail: "Lifting soaked drapes out of a tub is nobody's idea of an afternoon.",
        solution: "Leave the lifting to us",
        answer: "Bag them dry and hand them over at the door.",
      },
      {
        problem: "Bare windows for days",
        detail: "Once they're down, the room loses its privacy.",
        solution: "Plan your pickup",
        answer: "Choose a slot that suits you, and call us if you need them back by a particular day.",
      },
    ],
    marquee: ["Sheers", "Drapes", "Windows", "Doors"],
    band: "Same room. Brighter.",
    photos: [
      shot("curtain-cleaning", 1, 1700, 1133, "A sunlit living room with a sheer curtain beside an open door."),
      shot("curtain-cleaning", 2, 1100, 1650, "Blue curtains drawn back from a window over old rooftops."),
      shot("curtain-cleaning", 3, 1700, 1106, "A bright living room with tall windows and a grey sofa."),
    ],
    price: { kind: "match", pattern: "curtain" },
    faqs: [
      book("a curtain pickup"),
      { q: "Do I need to take the curtains down?", a: "Please have them down and bagged for pickup. Call us if that is difficult." },
      itemised,
    ],
    related: ["carpet-cleaning", "bedsheets-and-covers", "blankets"],
  },
  {
    slug: "bath-linen",
    name: "Bath Linen",
    title: "Towel and Bath Linen Laundry in Kochi",
    description: "Towels and bath linen washed fresh, dried and folded, with doorstep pickup in Kochi. Priced per item with GST.",
    hero: "split",
    story: "chapters",
    bentoFirst: true,
    bento: {
      layout: "a",
      caption: "Washed, dried and stacked.",
      fact: { value: "Fluffy", label: "Towels return washed fresh, dried and folded." },
      send: ["Bath towels", "Large towels", "Hand towels", "Bath mats"],
      care: ["Checked in", "Washed fresh", "Dried", "Folded"],
    },
    word: "Soft",
    headline: ["Towels you want", "to reach for."],
    intro: "Bath towels, hand towels and mats washed fresh, dried fully and folded.",
    storyTitle: "Goodbye, damp smell",
    pairs: [
      {
        problem: "That musty smell",
        detail: "Thick towels that never quite dry start to smell.",
        solution: "Washed and dried fully",
        answer: "Towels are washed fresh and dried before they are folded.",
      },
      {
        problem: "Heavy on your machine",
        detail: "A few wet towels and the drum is full.",
        solution: "Send them out",
        answer: "Hand them over with your other laundry in one pickup.",
      },
      {
        problem: "Running a guest house?",
        detail: "Linen for many rooms is a job of its own.",
        solution: "Ask about bulk pickup",
        answer: "Call or email us with what you need and how often, and we will arrange it.",
      },
    ],
    marquee: ["Towels", "Mats", "Fresh", "Folded"],
    band: "A small luxury, every morning.",
    photos: [
      shot("bath-linen", 1, 1700, 1456, "A stack of folded towels in pink, lilac, yellow, green and blue."),
      shot("bath-linen", 2, 1100, 1543, "Folded sage and cream towels stacked on a bed."),
      shot("bath-linen", 3, 1700, 1133, "Three white towels hanging on a bathroom rail."),
    ],
    price: { kind: "category", category: "Bathing" },
    faqs: [book("a towel pickup"), itemised, { q: "Do you take bulk linen?", a: "Yes. Call or email us and we will arrange a routine pickup." }],
    related: ["bedsheets-and-covers", "wash-and-fold", "blankets"],
  },
  {
    slug: "blankets",
    name: "Blankets",
    title: "Blanket Cleaning in Kochi",
    description: "Blankets, comforters and quilts deep cleaned and dried, collected from your door in Kochi. Priced per item with GST.",
    hero: "layers",
    story: "pinned",
    bento: {
      layout: "b",
      caption: "Layer by layer, soft again.",
      fact: { value: "8 types", label: "Blankets, quilts, comforters and woollens on the price list." },
      send: ["Blankets", "Quilts", "Comforters", "Woollens"],
      care: ["We collect", "Deep cleaned", "Dried", "Returned soft"],
    },
    word: "Warmth",
    headline: ["Heavy blankets,", "light work."],
    intro: "Comforters, quilts and woollens deep cleaned, dried and returned soft.",
    storyTitle: "Too big to wash at home",
    pairs: [
      {
        problem: "It won't fit",
        detail: "A king comforter is more than a home drum can turn.",
        solution: "Cleaned at our facility",
        answer: "Send it to us and it is deep cleaned away from your bathroom floor.",
      },
      {
        problem: "Stored and stale",
        detail: "Months in a cupboard leave blankets smelling closed in.",
        solution: "Freshen before use",
        answer: "Book a clean before the cool months, or before guests arrive.",
      },
      {
        problem: "Still damp inside",
        detail: "The outside feels dry while the filling is not.",
        solution: "Dried before return",
        answer: "Blankets are dried and returned soft.",
      },
    ],
    marquee: ["Quilts", "Comforters", "Woollens", "Blankets"],
    band: "Pull it up to your chin.",
    photos: [
      shot("blankets", 1, 1100, 1650, "Cushions and woven blankets piled high in a brick-walled room.", "50% 70%"),
      shot("blankets", 2, 1700, 1133, "Pink tulips lying on a white quilted blanket."),
      shot("blankets", 3, 1100, 1762, "A crocheted blanket striped in teal, pink and cream."),
    ],
    price: { kind: "category", category: "Blankets" },
    faqs: [book("a blanket pickup"), itemised, reach],
    related: ["bedsheets-and-covers", "carpet-cleaning", "curtain-cleaning"],
  },
  {
    slug: "shoe-cleaning",
    name: "Shoe Cleaning",
    title: "Shoe Cleaning Service in Kochi",
    description: "Shoe and sandal cleaning in Kochi with doorstep pickup. Cleaned and freshened, ready to wear again.",
    hero: "expand",
    story: "index",
    bentoFirst: true,
    bento: {
      layout: "c",
      caption: "Scrubbed up and ready to step out.",
      fact: { value: "A pair", label: "Priced per pair on the price list, with GST." },
      send: ["Sneakers", "Sports shoes", "Sandals", "Crocs", "Casual shoes"],
      care: ["Bag your pairs", "We collect", "Cleaned and freshened", "Returned to you"],
    },
    word: "Step",
    headline: ["Shoes that look", "cared for."],
    intro: "Send sneakers, shoes and sandals with your laundry and get them back cleaned and freshened.",
    storyTitle: "From muddy to ready",
    pairs: [
      {
        problem: "Monsoon mud",
        detail: "Kerala rain is not gentle on white sneakers.",
        solution: "Cleaned for you",
        answer: "Shoes and sandals are cleaned and freshened, ready to wear again.",
      },
      {
        problem: "The smell",
        detail: "Daily wear in a humid climate leaves shoes stale.",
        solution: "Freshened",
        answer: "Each pair is freshened as part of the cleaning.",
      },
      {
        problem: "Never getting to it",
        detail: "Scrubbing shoes is the chore that always moves to next week.",
        solution: "Add them to your pickup",
        answer: "Put them in a separate bag and hand them over with your laundry.",
      },
    ],
    marquee: ["Sneakers", "Sandals", "Crocs", "Shoes"],
    band: "Put your best foot forward.",
    photos: [
      shot("shoe-cleaning", 1, 1700, 1133, "A navy canvas sneaker worn with rolled jeans, in front of a brick wall."),
      shot("shoe-cleaning", 2, 1700, 1133, "A pair of black sneakers with white soles."),
      shot("shoe-cleaning", 3, 1700, 1133, "Hands tying the lace of a brown leather shoe."),
    ],
    price: { kind: "category", category: "Footwears" },
    faqs: [book("a shoe pickup"), itemised, { q: "Can I send shoes with my clothes?", a: "Yes, in the same pickup. Please keep them in a separate bag." }],
    related: ["apparel", "dry-cleaning", "wash-and-fold"],
  },
  {
    slug: "express-laundry",
    name: "Express Laundry",
    title: "Same Day Laundry in Kochi: Express Service",
    description: "Need laundry back fast in Kochi? iWash offers paid next-day and same-day delivery. See current charges and confirm availability.",
    hero: "split",
    story: "index",
    bento: {
      layout: "a",
      caption: "When two days is too long.",
      fact: { value: "2 speeds", label: "Paid next-day and same-day delivery, on top of free standard delivery." },
      send: ["Office wear", "Everyday clothes", "Uniforms", "Sarees", "Kurtas"],
      care: ["Call to confirm it can be done", "Choose the delivery speed", "We collect from your door", "Delivered back"],
    },
    word: "Soon",
    headline: ["Back sooner,", "when it matters."],
    intro: "For the trip, the interview or the function: choose next-day or same-day delivery. Call first so we can confirm it for your address and items.",
    storyTitle: "When plans change",
    pairs: [
      { problem: "The trip is tomorrow", detail: "The clothes you want to pack are still in the basket.", solution: "Next-day delivery", answer: "Pick the next-day option. Its current charge is shown on this page." },
      { problem: "The function is tonight", detail: "Two days is no use at all.", solution: "Ask for same day", answer: "Same-day delivery is a paid option. Call early so we can confirm the timing." },
      { problem: "Not everything is urgent", detail: "Paying for speed on a whole bag wastes money.", solution: "Split the order", answer: "Send urgent pieces at the faster speed and the rest by free standard delivery." },
    ],
    marquee: ["Next day", "Same day", "Pickup", "Delivery"],
    band: "Ready before you are.",
    photos: [
      shot("ironing", 2, 1700, 1133, "Pressed tops on white hangers along a display rail."),
      shot("wash-and-fold", 2, 1700, 1133, "A row of front-loading washing machines."),
      shot("pickup-delivery", 2, 1700, 1133, "A woman holding a parcel in a brick doorway.", "50% 12%"),
    ],
    price: { kind: "delivery" },
    faqs: [
      { q: "Is same-day laundry always available?", a: "No promise is made for every order. It depends on the pickup time, your address and the items, so call us to confirm before you rely on it." },
      { q: "What does express delivery cost?", a: "The current next-day and same-day charges are listed on this page and on the price list, in addition to the item prices." },
      reach,
    ],
    related: ["ironing", "wash-and-fold", "pickup-delivery"],
  },
  {
    slug: "pickup-delivery",
    name: "Pickup & Delivery",
    title: "Laundry Pickup and Delivery in Kochi",
    description: "Laundry pickup and delivery in Kochi. Choose a time slot in the app, hand over at the door and get it back finished.",
    hero: "cover",
    story: "wipe",
    bento: {
      layout: "d",
      caption: "Your door to ours and back.",
      fact: { value: "Your slot", label: "Pick the pickup time that suits your day." },
      send: ["Laundry", "Ironing", "Dry cleaning", "Carpets", "Curtains", "Shoes"],
      care: ["Book a slot", "Hand over at the door", "Cleaned at our facility", "Delivered back"],
    },
    word: "Doorstep",
    headline: ["We come to", "your door."],
    intro: "No bags on the bus and no shop counter. Choose a time, hand over your laundry and get it back at your doorstep.",
    storyTitle: "No trips, no queues",
    pairs: [
      {
        problem: "Carrying heavy bags",
        detail: "Getting laundry to a shop is a chore of its own.",
        solution: "Collected from your door",
        answer: "We come to you. Hand the bag over and you are done.",
      },
      {
        problem: "Shop hours don't fit",
        detail: "They close before you get home from work.",
        solution: "Choose your slot",
        answer: "Pick a pickup time in the app, or call us to arrange one.",
      },
      {
        problem: "A second trip to collect",
        detail: "And another queue when you get there.",
        solution: "Delivered back",
        answer: "Your order returns to the same door, packed and finished.",
      },
    ],
    marquee: ["Book", "Pickup", "Care", "Finish", "Deliver"],
    band: "Stay in. We'll handle the round trip.",
    photos: [
      shot("pickup-delivery", 1, 1700, 1133, "A person with a bag walking past a bright blue door.", "20% 50%"),
      shot("pickup-delivery", 2, 1700, 1133, "A woman holding a parcel in a brick doorway.", "50% 12%"),
      shot("pickup-delivery", 3, 1700, 1133, "A black front door on a brick house with climbing flowers."),
    ],
    price: { kind: "delivery" },
    faqs: [book("a pickup"), reach, { q: "Do I need to count my clothes first?", a: "No. The bill is based on the items we receive and check." }],
    related: ["wash-and-fold", "ironing", "dry-cleaning"],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug) ?? null;
}
