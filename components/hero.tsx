"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { media, type Media as MediaItem } from "@/lib/content";
import { CarouselStack } from "./carousel-stack";
import { Media } from "./media";
import { JoinButton } from "./join-button";
import { ease } from "./reveal";

type Token = string | { pill: MediaItem; alt: string };

// The headline, with little pills of your work set between the words.
const lines: Token[][] = [
  ["AI", "content", { pill: media.ugc, alt: "Food vendor app ad" }, "that"],
  ["stops", "the", "scroll.", { pill: media.fashion, alt: "Blue suit, city walk" }],
];
const indexed = lines.map((line, li) =>
  line.map((t, ti) => ({ t, i: lines.slice(0, li).reduce((n, l) => n + l.length, 0) + ti })),
);
const after = lines.flat().length;
const at = (i: number) => 0.15 + i * 0.05;

function Word({ i, last, children }: { i: number; last?: boolean; children: ReactNode }) {
  return (
    <span className={`inline-block overflow-hidden pb-[0.08em] align-bottom ${last ? "" : "mr-[0.22em]"}`}>
      <motion.span
        className="inline-block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease, delay: at(i) }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Pill({ i, m, alt }: { i: number; m: MediaItem; alt: string }) {
  return (
    <motion.span
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 180, damping: 18, delay: at(i) }}
      className="relative mr-[0.22em] inline-block h-[0.8em] w-[1.6em] overflow-hidden rounded-full bg-ink align-[-0.06em] transition-transform duration-500 ease-out-soft hover:scale-105 [&_button>span]:hidden"
    >
      <Media media={m} alt={alt} sizes="200px" small expand={alt} />
    </motion.span>
  );
}

export function Hero() {
  return (
    <section id="top" className="mx-auto w-full max-w-6xl px-5 pt-36 pb-20 sm:px-8 sm:pt-44">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease, delay: 0.1 }}
        className="flex items-center gap-2.5 text-sm text-ink/55"
      >
        <span className="size-1.5 rounded-full bg-brand" />
        Class opening soon
      </motion.span>

      <h1 className="mt-8 text-[clamp(2.6rem,7.4vw,6.4rem)] leading-[1] font-semibold tracking-[-0.055em] text-ink">
        {indexed.map((line, li) => (
          <span key={li} className="block">
            {line.map(({ t, i }) =>
              typeof t === "string" ? (
                <Word key={i} i={i}>
                  {t}
                </Word>
              ) : (
                <Pill key={i} i={i} m={t.pill} alt={t.alt} />
              ),
            )}
          </span>
        ))}
        <span className="block">
          <Word i={after}>Learn</Word>
          <Word i={after + 1}>it,</Word>
          <Word i={after + 2}>or</Word>
          <span className="relative inline-block text-brand">
            <Word i={after + 3}>hire</Word>
            <Word i={after + 4} last>
              me.
            </Word>
            {/* Hand-drawn underline */}
            <svg viewBox="0 0 300 24" preserveAspectRatio="none" className="absolute -bottom-[0.1em] left-0 h-[0.2em] w-full overflow-visible" aria-hidden>
              <motion.path
                d="M4 16 C 80 6, 170 4, 296 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="7"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease, delay: 1.2 }}
              />
            </svg>
          </span>
        </span>
      </h1>

      <div className="mt-14 grid items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.9 }}
        >
          <p className="max-w-md text-lg leading-relaxed text-ink/65">
            Everything on this page was made with AI. No camera, no studio, no actors. I make it
            for brands, and soon I&apos;ll show you exactly how.
          </p>
          <div className="mt-8">
            <JoinButton id="join" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: 1 }}
          className="justify-self-center lg:mr-10"
        >
          <CarouselStack />
        </motion.div>
      </div>
    </section>
  );
}
