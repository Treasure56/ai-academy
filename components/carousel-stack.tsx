"use client";

import Image from "next/image";
import { media } from "@/lib/content";
import Stack from "./react-bits/Stack";

/** A carousel I made, as a pile of slides you can drag or tap through. */
export function CarouselStack() {
  const cards = media.carousel.map((m, i) => (
    <Image key={m.src} src={m.src} alt={`KOVRA carousel, slide ${i + 1} of 5`} fill sizes="280px" draggable={false} />
  ));
  return (
    <div className="flex flex-col items-center">
      <div className="relative aspect-[4/5] w-[220px] sm:w-[260px]">
        <Stack
          cards={cards}
          layout="fan"
          visible={4}
          spread={0.6}
          radius={18}
          sendToBackOnClick
          autoplay
          autoplayDelay={3200}
          pauseOnHover
        />
      </div>
    </div>
  );
}
