"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { faqs } from "@/lib/content";
import { ease } from "./reveal";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="border-b border-ink/12">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <li key={f.q} className="border-t border-ink/12">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-6 text-left text-[19px] font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {f.q}
              <span
                className={`relative grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-500 ${isOpen ? "bg-ink" : "bg-ink/[0.06]"}`}
              >
                <span className={`absolute h-[1.5px] w-3 transition-colors duration-500 ${isOpen ? "bg-brand" : "bg-ink"}`} />
                <span
                  className={`absolute h-3 w-[1.5px] transition-[transform,background-color] duration-500 ease-out-soft ${isOpen ? "rotate-90 bg-brand" : "bg-ink"}`}
                />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 text-[17px] leading-relaxed text-ink/65">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
