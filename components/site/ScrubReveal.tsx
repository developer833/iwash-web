"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

const DELAY = 650; // ms before the sponge starts, so the page settles first
const DURATION = 2300; // ms for the sponge to cross the text
const STROKES = 7; // zig-zag passes across the text
const DIRTY = "#2e2923"; // grimy near-black the text starts as
const CLEAN = "#38bdf8"; // brand sky blue it is scrubbed back to

/**
 * Text that starts dirty and is scrubbed clean by a sponge moving in a zig-zag,
 * leaving soap bubbles behind and a sparkle once it is clean. Plays once on
 * load; with reduced motion the clean text shows straight away.
 */
export function ScrubReveal({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLSpanElement>(null);
  const clean = useRef<HTMLSpanElement>(null);
  const gleam = useRef<HTMLSpanElement>(null);
  const sponge = useRef<HTMLSpanElement>(null);
  const fx = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    // Reduced motion: the motion-reduce classes already show the clean text and hide the effect.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let lastBubble = 0;
    let finished = false;
    const start = performance.now() + DELAY;
    const timers: number[] = [];

    const frame = (now: number) => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const t = Math.min(Math.max((now - start) / DURATION, 0), 1);
      // Slow in and out, steady in the middle, like a real hand.
      const p = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

      // Triangle wave for the zig-zag: -1 → 1 → -1 across each pass.
      const phase = (p * STROKES) % 1;
      const tri = 1 - 4 * Math.abs(phase - 0.5);
      const x = -6 + p * (w + 12);
      const y = tri * h * 0.42;
      const tilt = tri * 16 + Math.sin(p * Math.PI * STROKES * 2) * 4;

      if (sponge.current && now >= start) {
        sponge.current.style.opacity = "1";
        sponge.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${tilt}deg)`;
      }
      if (clean.current) clean.current.style.setProperty("--p", `${Math.min(p * 100 + 4, 100)}%`);

      // Lather: bubbles shed from the sponge as it scrubs.
      if (now >= start && t < 1 && now - lastBubble > 45) {
        lastBubble = now;
        spawnBubble(fx.current, x, h / 2 + y);
        if (Math.random() < 0.45) spawnBubble(fx.current, x, h / 2 + y);
      }

      if (t < 1) {
        raf = requestAnimationFrame(frame);
      } else if (!finished) {
        finished = true;
        lift(sponge.current, x, y, tilt);
        timers.push(window.setTimeout(() => sparkle(fx.current, w, h), 150));
        timers.push(window.setTimeout(() => shine(gleam.current), 250));
        timers.push(window.setTimeout(() => setDone(true), 1600));
      }
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <span ref={wrap} className="relative inline-block">
      {/* Dirty base layer: carries the real text for screen readers. */}
      <span
        className="relative motion-reduce:text-[#38bdf8]!"
        style={{ color: done ? CLEAN : DIRTY, textShadow: done ? undefined : "0 0 1px rgba(90,80,60,0.6)" }}
      >
        {children}
      </span>

      {!done ? (
        <>
          {/* Clean layer, revealed behind the sponge with a soft wet edge. */}
          <span
            ref={clean}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 motion-reduce:hidden"
            style={{
              color: CLEAN,
              ["--p" as string]: "0%",
              WebkitMaskImage: "linear-gradient(to right, #000 calc(var(--p) - 8%), transparent var(--p))",
              maskImage: "linear-gradient(to right, #000 calc(var(--p) - 8%), transparent var(--p))",
            }}
          >
            {children}
          </span>
          <span
            ref={sponge}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1/2 z-10 opacity-0 will-change-transform motion-reduce:hidden"
          >
            <Sponge />
          </span>
        </>
      ) : null}

      {/* One gleam across the freshly cleaned letters. */}
      <span
        ref={gleam}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-clip-text text-transparent opacity-0"
        style={{
          backgroundImage: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.95) 50%, transparent 65%)",
          backgroundSize: "250% 100%",
          backgroundRepeat: "no-repeat",
        }}
      >
        {children}
      </span>

      <span ref={fx} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-visible" />
    </span>
  );
}

/* ---------- effects ---------- */

const rand = (a: number, b: number) => a + Math.random() * (b - a);

function spawnBubble(layer: HTMLElement | null, x: number, y: number) {
  if (!layer) return;
  const size = rand(3, 9);
  const b = document.createElement("span");
  b.style.cssText = `
    position:absolute;left:${x + rand(-10, 10)}px;top:${y + rand(-6, 8)}px;
    width:${size}px;height:${size}px;margin:-${size / 2}px 0 0 -${size / 2}px;border-radius:9999px;
    background:radial-gradient(circle at 32% 28%, rgba(255,255,255,0.95) 0 14%, rgba(255,255,255,0.08) 32%,
      rgba(186,230,253,0.18) 62%, rgba(244,114,182,0.25) 78%, rgba(255,255,255,0.75) 100%);
    box-shadow:inset 0 0 1px rgba(255,255,255,0.9), 0 0 2px rgba(255,255,255,0.25);
  `;
  layer.appendChild(b);
  const dx = rand(-14, 14);
  const dy = rand(-22, 14);
  const anim = b.animate(
    [
      { transform: "translate(0,0) scale(0.3)", opacity: 0.95 },
      { transform: `translate(${dx * 0.6}px,${dy * 0.6}px) scale(1)`, opacity: 0.9, offset: 0.7 },
      { transform: `translate(${dx}px,${dy}px) scale(1.35)`, opacity: 0 },
    ],
    { duration: rand(700, 1400), easing: "cubic-bezier(.2,.7,.3,1)" },
  );
  anim.onfinish = () => b.remove();
}

function lift(el: HTMLElement | null, x: number, y: number, tilt: number) {
  if (!el) return;
  const base = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  el.animate(
    [
      { transform: `${base} rotate(${tilt}deg)`, opacity: 1 },
      { transform: `${base} translate(14px, -10px) rotate(${tilt + 25}deg) scale(0.85)`, opacity: 0 },
    ],
    { duration: 500, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" },
  );
}

const STAR =
  '<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="currentColor" d="M12 0c.6 5.6 2.4 8.4 6 10.2 1.4.7 3.4 1.3 6 1.8-2.6.5-4.6 1.1-6 1.8-3.6 1.8-5.4 4.6-6 10.2-.6-5.6-2.4-8.4-6-10.2C4.6 13.1 2.6 12.5 0 12c2.6-.5 4.6-1.1 6-1.8C9.6 8.4 11.4 5.6 12 0Z"/></svg>';

function sparkle(layer: HTMLElement | null, w: number, h: number) {
  if (!layer) return;
  const count = 7;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    const size = rand(7, 13);
    s.innerHTML = STAR;
    s.style.cssText = `
      position:absolute;left:${((i + rand(0.15, 0.85)) / count) * w}px;top:${rand(-0.25, 1.1) * h}px;
      width:${size}px;height:${size}px;margin:-${size / 2}px 0 0 -${size / 2}px;
      color:${i % 3 === 0 ? "#e0f2fe" : "#ffffff"};
      filter:drop-shadow(0 0 3px rgba(56,189,248,0.9)) drop-shadow(0 0 6px rgba(255,255,255,0.6));
      opacity:0;
    `;
    layer.appendChild(s);
    const anim = s.animate(
      [
        { transform: "scale(0) rotate(0deg)", opacity: 0 },
        { transform: "scale(1) rotate(45deg)", opacity: 1, offset: 0.45 },
        { transform: "scale(0) rotate(90deg)", opacity: 0 },
      ],
      { duration: rand(650, 950), delay: i * 90 + rand(0, 80), easing: "ease-out", fill: "forwards" },
    );
    anim.onfinish = () => s.remove();
  }
}

function shine(el: HTMLElement | null) {
  if (!el) return;
  el.animate(
    [
      { backgroundPosition: "120% 0", opacity: 1 },
      { backgroundPosition: "-20% 0", opacity: 1, offset: 0.95 },
      { backgroundPosition: "-20% 0", opacity: 0 },
    ],
    { duration: 900, easing: "cubic-bezier(.4,0,.2,1)" },
  );
}

/* ---------- the sponge ---------- */

/** A two-layer kitchen sponge: yellow cellulose body under a green scour pad, with lather on its edge. */
function Sponge() {
  const id = useId().replace(/:/g, "");
  const body = `sb${id}`;
  const pad = `sp${id}`;
  const shade = `ss${id}`;
  const fibre = `sf${id}`;
  const shadow = `sd${id}`;

  // Fixed pore layout so the sponge looks the same on server and client.
  const pores: [number, number, number, number][] = [
    [8, 24, 1.6, 1.1], [14, 30, 1.1, 0.8], [19, 22, 1.9, 1.3], [25, 31, 1.3, 1], [30, 25, 1.7, 1.2],
    [36, 32, 1, 0.8], [41, 23, 1.5, 1.1], [47, 29, 1.8, 1.2], [53, 24, 1.2, 0.9], [57, 31, 1.4, 1],
    [11, 34, 1.2, 0.8], [22, 35, 1.5, 0.9], [33, 36, 1.1, 0.7], [44, 35, 1.4, 0.9], [52, 36, 1, 0.7],
    [16, 26.5, 0.8, 0.6], [28, 28.5, 0.9, 0.7], [39, 27.5, 0.8, 0.6], [50, 26.5, 0.9, 0.6], [6, 30, 0.9, 0.7],
  ];

  return (
    <svg width="40" height="28" viewBox="0 0 64 44" style={{ display: "block", overflow: "visible" }}>
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe373" />
          <stop offset="0.45" stopColor="#f9c626" />
          <stop offset="1" stopColor="#d99400" />
        </linearGradient>
        <linearGradient id={pad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4fae47" />
          <stop offset="1" stopColor="#23652a" />
        </linearGradient>
        <linearGradient id={shade} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.18" />
          <stop offset="0.25" stopColor="#000" stopOpacity="0" />
          <stop offset="0.8" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.22" />
        </linearGradient>
        <pattern id={fibre} width="6" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 2c1.5-2 3-2 6 0M0 4c2-1.4 4 .6 6-1" fill="none" stroke="#8fe07f" strokeOpacity="0.45" strokeWidth="0.6" />
        </pattern>
        <filter id={shadow} x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="1.6" floodColor="#000" floodOpacity="0.45" />
        </filter>
      </defs>

      <g filter={`url(#${shadow})`}>
        {/* Cellulose body, slightly squashed as if pressed down. */}
        <path d="M3 18.5c0-2 1.4-3 3.4-3h51.2c2 0 3.4 1 3.4 3v17c0 2.6-1.7 4-4.2 4.2C46 40.6 18 40.6 7.2 39.7 4.7 39.5 3 38.1 3 35.5z" fill={`url(#${body})`} />
        {pores.map(([cx, cy, rx, ry], i) => (
          <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="#b07800" fillOpacity="0.55" />
        ))}
        {pores.slice(0, 10).map(([cx, cy, rx], i) => (
          <ellipse key={`h${i}`} cx={cx + 0.4} cy={cy - rx * 0.6} rx={rx * 0.5} ry={0.35} fill="#fff6c8" fillOpacity="0.7" />
        ))}
        <path d="M3 18.5c0-2 1.4-3 3.4-3h51.2c2 0 3.4 1 3.4 3v17c0 2.6-1.7 4-4.2 4.2C46 40.6 18 40.6 7.2 39.7 4.7 39.5 3 38.1 3 35.5z" fill={`url(#${shade})`} />

        {/* Green scour pad on top. */}
        <path d="M2.5 9.2C2.5 6.4 4.3 5 7 5h50c2.7 0 4.5 1.4 4.5 4.2v5.4c0 1.6-1.1 2.4-2.8 2.4H5.3c-1.7 0-2.8-.8-2.8-2.4z" fill={`url(#${pad})`} />
        <path d="M2.5 9.2C2.5 6.4 4.3 5 7 5h50c2.7 0 4.5 1.4 4.5 4.2v5.4c0 1.6-1.1 2.4-2.8 2.4H5.3c-1.7 0-2.8-.8-2.8-2.4z" fill={`url(#${fibre})`} />
        <path d="M6 6.6h51" stroke="#bff5b0" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round" />
        <path d="M3 16.4h58" stroke="#14421a" strokeOpacity="0.5" strokeWidth="0.8" />
      </g>

      {/* Lather clinging to the bottom edge. */}
      <g fill="#ffffff">
        <circle cx="9" cy="40" r="2.6" fillOpacity="0.9" />
        <circle cx="14" cy="41.2" r="1.9" fillOpacity="0.85" />
        <circle cx="21" cy="40.6" r="2.9" fillOpacity="0.92" />
        <circle cx="28" cy="41.6" r="1.7" fillOpacity="0.8" />
        <circle cx="34" cy="40.4" r="2.4" fillOpacity="0.9" />
        <circle cx="41" cy="41.4" r="2" fillOpacity="0.85" />
        <circle cx="48" cy="40.3" r="2.7" fillOpacity="0.92" />
        <circle cx="55" cy="41" r="1.8" fillOpacity="0.8" />
      </g>
      <g fill="none" stroke="#bae6fd" strokeOpacity="0.7" strokeWidth="0.5">
        <circle cx="21" cy="40.6" r="2.9" />
        <circle cx="48" cy="40.3" r="2.7" />
      </g>
    </svg>
  );
}
