import Image from "next/image";

/**
 * One half of a real velvet curtain photograph. The two halves sit edge to edge
 * to form a closed curtain, then part on scroll. Each file is ~65 KB; next/image
 * serves it at the width the screen needs.
 */
export function Drape({ side }: { side: "l" | "r" }) {
  return (
    <div className="relative h-full w-full overflow-hidden shadow-[0_22px_34px_rgba(0,0,0,0.55)]" aria-hidden="true">
      <Image
        src={side === "l" ? "/service-photos/curtain-drape-left.webp" : "/service-photos/curtain-drape-right.webp"}
        alt=""
        fill
        priority
        sizes="(min-width: 768px) 52vw, 60vw"
        quality={70}
        className="object-cover"
        style={{ objectPosition: side === "l" ? "right center" : "left center" }}
      />
      {/* Shadow under the rod, a soft fall-off to the floor, and the sewn hem. */}
      <div className="absolute inset-0 bg-linear-to-b from-black/55 via-transparent via-[14%] to-black/35" />
      <div className="absolute inset-x-0 bottom-[6%] border-t border-dashed border-white/20" />
      {/* Edge of the drape where it meets the other half. */}
      <div className={`absolute inset-y-0 w-10 ${side === "l" ? "right-0 bg-linear-to-l" : "left-0 bg-linear-to-r"} from-black/30 to-transparent`} />
      {/* Gathered header band with the rings that hang from the rod. */}
      <div className="absolute inset-x-0 top-0 h-5 bg-black/45 shadow-[0_3px_6px_rgba(0,0,0,0.4)]" />
      <div className="absolute inset-x-0 -top-1.5 flex justify-around px-2">
        {Array.from({ length: 7 }, (_, i) => (
          <span
            key={i}
            className="h-4 w-3 rounded-full border-2 border-[color-mix(in_srgb,var(--glow)_70%,#fff)] shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
          />
        ))}
      </div>
    </div>
  );
}

/** The pole the drapes hang from, with a finial at each end. Stays put while they part. */
export function CurtainRod() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)+0.1rem)] z-[5] hidden motion-safe:block">
      <div className="mx-2 h-2 rounded-full bg-linear-to-b from-[color-mix(in_srgb,var(--glow)_80%,#fff)] via-[var(--glow)] to-[color-mix(in_srgb,var(--glow)_40%,#000)] shadow-[0_4px_8px_rgba(0,0,0,0.5)]" />
      <span className="absolute left-0 -top-1.5 h-5 w-5 rounded-full bg-radial from-[color-mix(in_srgb,var(--glow)_70%,#fff)] to-[color-mix(in_srgb,var(--glow)_45%,#000)] shadow-md" />
      <span className="absolute right-0 -top-1.5 h-5 w-5 rounded-full bg-radial from-[color-mix(in_srgb,var(--glow)_70%,#fff)] to-[color-mix(in_srgb,var(--glow)_45%,#000)] shadow-md" />
    </div>
  );
}
