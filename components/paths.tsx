"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { hire, paths, waitlist } from "@/lib/content";
import { ease } from "./reveal";

/** "Where are you starting from?" Pick one, get an answer and the right next step. */
export function Paths() {
  const [active, setActive] = useState(0);
  const p = paths[active];
  const href = p.cta === "hire" ? hire.url : waitlist.url;

  return (
    <div>
      <div role="tablist" aria-label="Where are you starting from?" className="flex flex-wrap gap-2">
        {paths.map((x, i) => (
          <button
            key={x.tab}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls="path-panel"
            onClick={() => setActive(i)}
            className={`relative rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors duration-300 ${
              i === active ? "text-paper" : "text-ink/60 hover:text-ink"
            }`}
          >
            {i === active && (
              <motion.span
                layoutId="path-pill"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            {i !== active && <span className="absolute inset-0 rounded-full ring-1 ring-ink/12 ring-inset" />}
            <span className="relative">{x.tab}</span>
          </button>
        ))}
      </div>

      <div id="path-panel" role="tabpanel" className="mt-8 min-h-[14rem] sm:min-h-[11.5rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
          >
            <h3 className="text-[clamp(1.6rem,3.2vw,2.4rem)] leading-tight font-semibold tracking-[-0.035em]">{p.title}</h3>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink/60">{p.body}</p>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-2 font-medium text-brand"
            >
              {p.cta === "hire" ? "Start a project" : "Join the waitlist"}
              <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2 transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
