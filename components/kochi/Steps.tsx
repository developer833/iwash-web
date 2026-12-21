"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";

/** The pickup steps, with a line that fills as the visitor scrolls past them. */
export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });

  return (
    <div ref={ref} className="mt-12 md:mt-16">
      <div aria-hidden="true" className="h-1 overflow-hidden rounded-full bg-white/15">
        <motion.div
          className="motion-reset h-full origin-left bg-linear-to-r from-iwash-secondary to-iwash-tertiary"
          style={{ scaleX: scrollYProgress }}
        />
      </div>
      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title} className="rounded-3xl bg-white/8 p-6 ring-1 ring-white/15 backdrop-blur md:p-7">
            <span aria-hidden="true" className="display text-5xl text-iwash-tertiary">
              0{i + 1}
            </span>
            <h3 className="mt-5 text-xl font-extrabold tracking-tight">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-white/80">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
