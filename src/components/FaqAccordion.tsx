"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { FaqSection } from "@/content/faq";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Sectioned FAQ accordion. Keys open state on "sectionIndex:itemIndex" so one
 * answer is open at a time across the whole page, not one per section.
 */
export default function FaqAccordion({ sections }: { sections: FaqSection[] }) {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <div className="space-y-20">
      {sections.map((section, sectionIndex) => (
        <section key={section.heading}>
          <h2 className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            {section.heading}
          </h2>

          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {section.items.map((item, itemIndex) => {
              const key = `${sectionIndex}:${itemIndex}`;
              const isOpen = openKey === key;

              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenKey(isOpen ? null : key)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-6 py-6 text-left"
                  >
                    <span className="text-lg font-medium leading-snug text-white">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-xl font-light text-neutral-500"
                    >
                      {isOpen ? "–" : "+"}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[68ch] pb-7 text-lg leading-relaxed text-neutral-400">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
