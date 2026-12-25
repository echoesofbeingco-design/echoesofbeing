"use client";

import { useId, useState } from "react";
import type { FAQItem } from "@/data/faqs";

/**
 * Animated accordion for the FAQ.
 *
 * Kept separate from <FAQSection> (a server component) so the FAQPage JSON-LD
 * still server-renders. The answer text is always in the markup — only its
 * height and opacity are animated via a grid-rows 0fr→1fr transition, which is
 * smooth across browsers (unlike native <details>, which can't animate its
 * reveal consistently) and keeps the full answer in the initial HTML for
 * crawlers and answer engines. Respects prefers-reduced-motion.
 */
function FAQRow({ item }: { item: FAQItem }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border-b border-border">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-start justify-between gap-5 py-5 text-left"
      >
        <span className="font-serif text-lg md:text-xl text-forest leading-snug">
          {item.question}
        </span>
        <span
          aria-hidden
          className={`mt-1.5 flex-shrink-0 text-sage-500 transition-transform duration-300 ease-out motion-reduce:transition-none ${
            open ? "rotate-45" : ""
          }`}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`pb-6 -mt-1 pr-9 transition-opacity duration-300 ease-out motion-reduce:transition-none ${
              open ? "opacity-100" : "opacity-0"
            }`}
          >
            {item.answer.split("\n\n").map((para, p) => (
              <p
                key={p}
                className="text-muted leading-relaxed [&:not(:first-child)]:mt-3"
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQList({ items }: { items: FAQItem[] }) {
  return (
    <div className="border-t border-border">
      {items.map((item, i) => (
        <FAQRow key={i} item={item} />
      ))}
    </div>
  );
}
