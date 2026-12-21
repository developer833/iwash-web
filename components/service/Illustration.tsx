import type { ReactNode } from "react";

/**
 * One small line drawing per service, animated with CSS (see "Service pages"
 * in globals.css). Drawn in currentColor so each page tints its own.
 */
const art: Record<string, ReactNode> = {
  "wash-and-fold": (
    <>
      <rect x="40" y="24" width="120" height="152" rx="14" />
      <path d="M40 56h120" />
      <circle cx="58" cy="40" r="5" />
      <circle cx="76" cy="40" r="5" />
      <circle cx="100" cy="114" r="44" />
      <g className="svc-spin">
        <circle cx="100" cy="114" r="31" strokeDasharray="22 16" />
        <circle cx="90" cy="102" r="6" />
        <circle cx="112" cy="124" r="9" />
      </g>
    </>
  ),
  ironing: (
    <>
      <path d="M28 150h144" />
      <g className="svc-glide">
        <path d="M58 140h92c0-30-18-48-48-48H76" />
        <path d="M58 140c0-16 6-28 18-34" />
        <path d="M82 92V74h38v18" />
        <circle cx="118" cy="120" r="7" />
      </g>
      <g className="svc-steam">
        <path d="M46 116c-10-10 8-16-2-28" />
        <path d="M30 122c-10-10 8-16-2-28" />
      </g>
    </>
  ),
  "dry-cleaning": (
    <g className="svc-sway">
      <path d="M100 52c0-8 12-8 12-18a12 12 0 0 0-24 0" />
      <path d="M100 52 36 92h128Z" />
      <path d="M58 92 46 178h108L142 92" />
      <path d="m82 92 18 34 18-34M100 126v52" />
      <circle cx="108" cy="144" r="3" />
      <circle cx="108" cy="162" r="3" />
    </g>
  ),
  "inner-wear": (
    <>
      <path d="M16 46q84 26 168 0" />
      <g className="svc-sway">
        <path d="M54 62v56l-20 18a14 14 0 0 0 20 20l28-30V62Z" />
        <path d="M54 76h28" />
        <path d="M62 50v18" />
      </g>
      <g className="svc-sway svc-late">
        <path d="M122 62v56l-20 18a14 14 0 0 0 20 20l28-30V62Z" />
        <path d="M122 76h28" />
        <path d="M140 50v18" />
      </g>
    </>
  ),
  apparel: (
    <>
      <path d="M20 40h160" />
      <g className="svc-sway">
        <path d="M58 40v18l-26 22 12 16 12-8v66h36V88l12 8 12-16-26-22-32 0" />
      </g>
      <g className="svc-sway svc-late">
        <path d="M140 40v22l-14 20-12 82h54l-12-82-16-20" />
        <path d="M128 82h24M126 120l8 44M148 116l6 48" />
      </g>
    </>
  ),
  "carpet-cleaning": (
    <>
      <path d="M40 66h124v92H40Z" />
      <path d="M54 80h96v64H54Z" />
      <path className="svc-draw" d="m102 90 24 22-24 22-24-22Z" />
      <path d="M46 158v16M62 158v16M78 158v16M94 158v16M110 158v16M126 158v16M142 158v16M158 158v16" />
      <g className="svc-glide">
        <path d="M28 46h60l8 16H20Z" />
        <path d="M54 46V22" />
      </g>
    </>
  ),
  "bedsheets-and-covers": (
    <>
      <path d="M24 60v112M176 110v62M24 150h152M24 110h152" />
      <rect x="36" y="86" width="48" height="24" rx="10" />
      <path className="svc-wave" d="M76 110q26-18 50 0t50 0v30H76Z" />
      <g className="svc-twinkle">
        <path d="M130 46v20M120 56h20" />
        <path d="M160 68v12M154 74h12" />
      </g>
    </>
  ),
  "curtain-cleaning": (
    <>
      <path d="M14 30h172" />
      <circle cx="14" cy="30" r="5" />
      <circle cx="186" cy="30" r="5" />
      <rect x="58" y="46" width="84" height="118" rx="3" />
      <path d="M100 46v118M58 105h84" />
      <g className="svc-part-l">
        <path d="M28 36h62c-2 44-14 70-34 86 16 14 24 30 26 50 -10 6-38 6-54 0Z" />
        <path d="M44 36c0 60-4 110-8 134M62 36c-2 50-2 90 0 132M78 36c0 40-8 66-20 84" strokeWidth={2.5} />
        <path d="M30 124c10-6 20-6 30 0" />
      </g>
      <g className="svc-part-r">
        <path d="M172 36h-62c2 44 14 70 34 86-16 14-24 30-26 50 10 6 38 6 54 0Z" />
        <path d="M156 36c0 60 4 110 8 134M138 36c2 50 2 90 0 132M122 36c0 40 8 66 20 84" strokeWidth={2.5} />
        <path d="M170 124c-10-6-20-6-30 0" />
      </g>
    </>
  ),
  "bath-linen": (
    <>
      <path d="M30 172h140" />
      <rect x="44" y="134" width="112" height="34" rx="12" />
      <rect x="52" y="98" width="96" height="34" rx="12" />
      <g className="svc-drop">
        <rect x="60" y="62" width="80" height="34" rx="12" />
        <path d="M60 80h80" />
      </g>
      <path d="M44 152h112M52 116h96" />
      <g className="svc-twinkle">
        <path d="M162 46v20M152 56h20" />
        <path d="M38 62v12M32 68h12" />
      </g>
    </>
  ),
  blankets: (
    <>
      <path d="M34 34h98l34 34v98H34Z" />
      <path d="M34 100 100 34l66 66-66 66ZM34 67l33-33M34 133l33 33M133 166l33-33" />
      <path d="M67 67l66 66M133 67l-66 66" />
      <g className="svc-tilt">
        <path d="M132 34v34h34Z" fill="currentColor" />
      </g>
      <g className="svc-twinkle">
        <path d="M180 22v20M170 32h20" />
        <path d="M18 168v12M12 174h12" />
      </g>
    </>
  ),
  "shoe-cleaning": (
    <>
      <g className="svc-tilt">
        <path d="M30 140V86c18 12 34 10 44-4l30 30c14 12 42 10 60 24 6 6 6 16-4 18H36c-4 0-6-6-6-14Z" />
        <path d="M30 140h142M84 92l-10 12M96 104l-10 12M108 116l-8 10" />
      </g>
      <g className="svc-twinkle">
        <path d="M148 56v28M134 70h28" />
        <path d="M112 38v14M105 45h14" />
      </g>
    </>
  ),
  "pickup-delivery": (
    <>
      <path className="svc-road" d="M10 166h180" strokeDasharray="18 14" />
      <g className="svc-bob">
        <path d="M24 66h96v78H24Z" />
        <path d="M120 90h32l24 30v24h-56Z" />
        <path d="M134 102h14l12 16h-26Z" />
        <circle cx="54" cy="150" r="14" />
        <circle cx="146" cy="150" r="14" />
        <path d="M54 92h36v30H54ZM62 92c0-12 20-12 20 0" />
      </g>
    </>
  ),
};

art["express-laundry"] = art["pickup-delivery"];

export function Illustration({ slug, className = "" }: { slug: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {art[slug]}
    </svg>
  );
}
