"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { curriculum } from "@/lib/content";
import { Media } from "./media";
import { useLightbox } from "./lightbox";

/** The class, as a numbered list. On desktop, hovering a lesson shows a preview that follows the cursor. */
export function LearnList() {
  const [active, setActive] = useState<number | null>(null);
  const open = useLightbox();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });
  const item = active === null ? null : curriculum[active];

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ol className="border-b border-ink/10">
        {curriculum.map((c, i) => (
          <li
            key={c.title}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(c.media ? i : null)}
            className="group relative grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 border-t border-ink/10 py-6 sm:grid-cols-[4rem_1fr]"
          >
            <span className="text-sm font-medium text-ink/35 tabular-nums transition-colors duration-300 group-hover:text-brand">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[clamp(1.25rem,2.4vw,1.85rem)] leading-tight font-semibold tracking-[-0.035em] text-ink transition-transform duration-500 ease-out-soft lg:group-hover:translate-x-2">
                {c.media ? (
                  <button
                    type="button"
                    onClick={() => c.media && open({ media: c.media, title: c.title })}
                    className="cursor-zoom-in text-left after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    {c.title}
                  </button>
                ) : (
                  c.title
                )}
                {c.bonus && (
                  <span className="rounded-md bg-brand px-2 py-0.5 text-xs font-semibold tracking-normal text-on-brand">
                    Bonus
                  </span>
                )}
              </h3>
              <p className="mt-1 text-[15px] leading-relaxed text-ink/50">{c.body}</p>
              {c.media && (
                <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-brand lg:hidden" aria-hidden>
                  <svg viewBox="0 0 24 24" className="size-3 fill-current">
                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
                  </svg>
                  See an example
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>

      {/* Floating preview (desktop only) */}
      <motion.div
        style={{ x: sx, y: sy }}
        className="pointer-events-none absolute top-0 left-0 z-10 hidden lg:block"
        aria-hidden
      >
        <AnimatePresence>
          {item?.media && (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="absolute -top-36 left-10 aspect-[4/5] w-56 overflow-hidden rounded-2xl bg-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)]"
            >
              <Media media={item.media} alt="" sizes="224px" small />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
