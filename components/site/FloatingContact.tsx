"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { WhatsAppIcon, whatsappHref } from "@/components/site/WhatsAppButton";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** One floating button that fans out the Call and WhatsApp actions on tap. */
export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { phone, phoneHref } = site.contact;
  const wa = whatsappHref();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  if (!phoneHref && !wa) return null;

  const item =
    "flex items-center gap-2 rounded-full p-3.5 text-white shadow-lg transition-[opacity,transform] duration-300 ease-[var(--ease-brand)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-iwash-neutral md:px-5";
  const state = (i: number) =>
    open
      ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
      : `pointer-events-none translate-y-4 scale-75 opacity-0 ${i ? "delay-0" : ""}`;

  return (
    <div ref={ref} data-click-location="floating_contact" className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 md:bottom-6 md:right-6">
      {wa ? (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with iWash on WhatsApp (opens in a new tab)"
          tabIndex={open ? 0 : -1}
          style={{ transitionDelay: open ? "60ms" : "0ms" }}
          className={`${item} bg-[#25D366] ${state(0)}`}
        >
          <WhatsAppIcon className="h-6 w-6" />
          <span className="hidden text-sm font-bold md:inline">Chat with us</span>
        </a>
      ) : null}
      {phoneHref ? (
        <a
          href={phoneHref}
          aria-label={`Call iWash on ${phone}`}
          tabIndex={open ? 0 : -1}
          style={{ transitionDelay: open ? "0ms" : "0ms" }}
          className={`${item} bg-iwash-primary ${state(1)}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" {...stroke}>
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
          </svg>
          <span className="hidden text-sm font-bold md:inline">Call now</span>
        </a>
      ) : null}

      <button
        type="button"
        data-click-id={open ? "close_contact_options" : "open_contact_options"}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close contact options" : "Contact iWash"}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-iwash-neutral text-white shadow-[0_10px_30px_-8px_rgba(2,20,40,0.7)] transition-transform duration-300 ease-[var(--ease-brand)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-iwash-primary"
      >
        {!open ? (
          <span
            className="absolute inset-0 -z-10 animate-ping rounded-full bg-iwash-neutral/40 [animation-duration:2.6s] motion-reduce:hidden"
            aria-hidden="true"
          />
        ) : null}
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`absolute h-6 w-6 transition-[opacity,transform] duration-300 ${open ? "scale-50 rotate-90 opacity-0" : "scale-100 opacity-100"}`}
          {...stroke}
        >
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
          <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`absolute h-6 w-6 transition-[opacity,transform] duration-300 ${open ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-90 opacity-0"}`}
          {...stroke}
        >
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
  );
}
