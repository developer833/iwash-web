/** Laundry photos for each location page. Stock images, no attribution needed (see PHOTO-CREDITS.md). Each area gets its own pair. */

export type AreaPhoto = { src: string; alt: string; focal: string; ratio: number };

export const areaPhotos: Record<string, [AreaPhoto, AreaPhoto]> = {
  kakkanad: [
    { src: "/service-photos/wash-and-fold-2.webp", alt: "A row of front-loading commercial washing machines in a laundry", focal: "50% 50%", ratio: 1.5 },
    { src: "/service-photos/inner-wear-3.webp", alt: "Freshly cleaned white garments hanging in a row on pale hangers", focal: "50% 50%", ratio: 1.5 },
  ],
  infopark: [
    { src: "/service-photos/ironing-3.webp", alt: "A steam iron resting on a pressing board ready for shirts", focal: "50% 50%", ratio: 1.5 },
    { src: "/service-photos/pickup-delivery-2.webp", alt: "A person holding a parcel in a brick doorway ready for laundry handover", focal: "50% 12%", ratio: 1.5 },
  ],
  palarivattom: [
    { src: "/service-photos/bath-linen-1.webp", alt: "A stack of folded towels in pink, purple, yellow, green and blue", focal: "50% 50%", ratio: 1.5 },
    { src: "/service-photos/inner-wear-1.webp", alt: "Colourful socks pegged on a washing line in the sun", focal: "50% 50%", ratio: 1.5 },
  ],
  aluva: [
    { src: "/service-photos/bedsheets-and-covers-3.webp", alt: "A freshly made bed with crisp white linen and striped pillows", focal: "50% 50%", ratio: 1.5 },
    { src: "/service-photos/pickup-delivery-3.webp", alt: "A front door with a step, where a laundry bag is collected", focal: "50% 50%", ratio: 1.5 },
  ],
  pukkattupady: [
    { src: "/service-photos/carpet-cleaning-2.webp", alt: "A pair of grey slippers on a soft cream rug", focal: "50% 50%", ratio: 1.5 },
    { src: "/service-photos/shoe-cleaning-2.webp", alt: "A clean pair of black trainers on a white background", focal: "50% 50%", ratio: 1.5 },
  ],
};
