"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Media } from "@/lib/content";
import { getLenis } from "./smooth-scroll";

type Item = { media: Media; title: string };
const Ctx = createContext<(item: Item) => void>(() => {});

/** Opens a piece of work big, over the page. */
export const useLightbox = () => useContext(Ctx);

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [item, setItem] = useState<Item | null>(null);
  const opener = useRef<Element | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const open = useCallback((next: Item) => {
    opener.current = document.activeElement;
    setItem(next);
  }, []);
  const close = useCallback(() => setItem(null), []);

  useEffect(() => {
    if (!item) return;
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      getLenis()?.start();
      (opener.current as HTMLElement | null)?.focus?.({ preventScroll: true });
    };
  }, [item, close]);

  return (
    <Ctx.Provider value={open}>
      {children}
      <AnimatePresence>
        {item && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-[transform,background-color] duration-300 hover:scale-105 hover:bg-white/20 active:scale-95 sm:top-6 sm:right-6"
            >
              <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>

            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 10 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-full flex-col items-center"
            >
              {item.media.type === "video" ? (
                <video
                  src={item.media.hd}
                  poster={item.media.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[82dvh] w-auto max-w-full rounded-2xl bg-black shadow-2xl"
                />
              ) : (
                <div className="relative h-[82dvh] w-[92vw] max-w-5xl">
                  <Image src={item.media.src} alt={item.title} fill sizes="92vw" quality={75} className="object-contain" />
                </div>
              )}
              <p className="mt-4 text-sm text-white/70">{item.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
