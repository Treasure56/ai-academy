import type { LessonArt as Art } from "@/lib/content";

function Play() {
  return (
    <svg viewBox="0 0 24 24" className="size-3 shrink-0 fill-current" aria-hidden>
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
    </svg>
  );
}

/** Simple drawn cards for lessons that don't have an example yet. Illustrations only: no results or numbers. */
export function LessonArt({ art }: { art: Art }) {
  if (art === "drama") {
    return (
      <div className="flex h-full flex-col justify-center gap-2 bg-[#151514] p-4 text-[11px] font-medium text-white sm:p-6 sm:text-xs" aria-hidden>
        {["Episode 1", "Episode 2"].map((e) => (
          <div key={e} className="flex items-center gap-2 rounded-xl bg-white/8 px-3 py-2.5 text-white/60">
            <Play />
            {e}
          </div>
        ))}
        <div className="flex items-center gap-2 rounded-xl bg-brand px-3 py-2.5 text-white">
          <Play />
          Episode 3
          <span className="ml-auto text-white/75">Next</span>
        </div>
      </div>
    );
  }

  if (art === "agents") {
    return (
      <div className="flex h-full flex-col justify-center gap-3 bg-surface p-4 text-[11px] sm:p-6 sm:text-xs" aria-hidden>
        <div className="flex flex-wrap gap-1.5">
          {["Claude", "ChatGPT", "Muse AI"].map((t) => (
            <span key={t} className="rounded-full bg-ink/6 px-2.5 py-1 font-medium text-ink/70">
              {t}
            </span>
          ))}
        </div>
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-ink px-3 py-2 leading-snug text-paper">
          Write five hooks for a skincare ad
        </p>
        <div className="max-w-[85%] space-y-1.5 rounded-2xl rounded-bl-md bg-ink/6 px-3 py-3">
          <div className="h-1.5 w-full rounded-full bg-ink/15" />
          <div className="h-1.5 w-4/5 rounded-full bg-ink/15" />
          <div className="h-1.5 w-3/5 rounded-full bg-ink/15" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-center gap-2.5 bg-brand p-4 text-[11px] sm:p-6 sm:text-xs" aria-hidden>
      <div className="rounded-2xl bg-white p-3 text-[#111111] shadow-[0_12px_30px_-12px_rgb(0_0_0/0.35)]">
        <p className="font-semibold">New message</p>
        <p className="mt-1 leading-snug text-[#111111]/70">Hi, can you make ads for our brand?</p>
      </div>
      <div className="ml-auto rounded-2xl rounded-br-md bg-white/15 px-3 py-2 font-medium text-white">Yes, here&apos;s how I work</div>
    </div>
  );
}
