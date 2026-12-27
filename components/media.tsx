"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import type { Media as MediaItem } from "@/lib/content";
import { useLightbox } from "./lightbox";

/**
 * An image, or a muted looping video that only plays while on screen.
 * With `sound`, a small button turns the audio on and off.
 * With `expand`, clicking opens the piece big in the lightbox (`expand` is its title).
 */
export function Media({
  media,
  alt,
  sizes,
  small = false,
  sound = false,
  preload = false,
  expand,
  focusable = true,
}: {
  media: MediaItem;
  alt: string;
  sizes: string;
  /** Use the lighter video file (for small cards). */
  small?: boolean;
  sound?: boolean;
  preload?: boolean;
  expand?: string;
  /** Set false for decorative copies (e.g. the marquee's duplicate set). */
  focusable?: boolean;
}) {
  const inner =
    media.type === "image" ? (
      <Image src={media.src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" draggable={false} />
    ) : (
      <Video src={small ? media.small : media.src} poster={media.poster} alt={alt} sound={sound} />
    );
  if (!expand) return inner;
  return (
    <>
      {inner}
      <Expand media={media} title={expand} focusable={focusable} />
    </>
  );
}

function Expand({ media, title, focusable }: { media: MediaItem; title: string; focusable: boolean }) {
  const open = useLightbox();
  const video = media.type === "video";
  return (
    <button
      type="button"
      onClick={() => open({ media, title })}
      tabIndex={focusable ? undefined : -1}
      aria-label={`${video ? "Play" : "View"} ${title}`}
      className="group/x absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
    >
      {video && (
        <span className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-black/40 text-white ring-1 ring-white/20 backdrop-blur-md transition-transform duration-300 ease-out-soft group-hover/x:scale-110">
          <svg viewBox="0 0 24 24" className="ml-0.5 size-4 fill-current" aria-hidden>
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
          </svg>
        </span>
      )}
    </button>
  );
}

function Video({ src, poster, alt, sound }: { src: string; poster: string; alt: string; sound: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) v.play().catch(() => {});
  };

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {sound && (
        <button
          type="button"
          onClick={toggle}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          className="absolute right-3 bottom-3 z-10 grid size-10 place-items-center rounded-full bg-black/45 text-white ring-1 ring-white/15 backdrop-blur-md transition-transform duration-300 hover:scale-105 active:scale-95"
        >
          <svg viewBox="0 0 24 24" className="size-[18px] fill-none stroke-current stroke-2" aria-hidden>
            <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" strokeLinejoin="round" />
            {muted ? (
              <path d="m16 9.5 5 5m0-5-5 5" strokeLinecap="round" />
            ) : (
              <path d="M16 9a4.5 4.5 0 0 1 0 6m2.5-8.5a8 8 0 0 1 0 11" strokeLinecap="round" />
            )}
          </svg>
        </button>
      )}
    </>
  );
}
