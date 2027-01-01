import Image from "next/image";
import { Nav, Logo } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { Media } from "@/components/media";
import { LessonArt } from "@/components/lesson-art";
import { Faq } from "@/components/faq";
import { JoinButton } from "@/components/join-button";
import { Paths } from "@/components/paths";
import { about, curriculum, earn, edits, hire, hireSteps, photoshoots, services, work } from "@/lib/content";

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const h2 = "text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.045em]";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2 transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
      <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WorkSet({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 gap-4 pr-4" aria-hidden={hidden || undefined}>
      {work.map((w) => (
        <li key={w.title} className="w-48 shrink-0 sm:w-60">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink/5 transition-transform duration-500 ease-out-soft hover:scale-[0.98]">
            <Media media={w.media} alt={hidden ? "" : w.title} sizes="256px" small expand={w.title} focusable={!hidden} />
          </div>
          <p className="mt-3 text-sm text-ink/45">{w.title}</p>
        </li>
      ))}
    </ul>
  );
}

/** A slow strip of work that scrolls on its own. */
function Work() {
  return (
    <section id="work" className="scroll-mt-24 pt-16 sm:pt-24">
      <Reveal className={wrap}>
        <h2 className={h2}>
          Look closely. <span className="text-ink/30">None of it was filmed.</span>
        </h2>
        <p className="mt-5 max-w-md leading-relaxed text-ink/50">
          No set, no photographer, no models. Tap any piece to see it up close.
        </p>
      </Reveal>
      <div className="mt-12 overflow-x-clip">
        <div className="marquee flex w-max">
          <WorkSet />
          <WorkSet hidden />
        </div>
      </div>
    </section>
  );
}

/** Raw footage next to the finished edit, plus clips made entirely with AI. */
function Edits() {
  return (
    <section id="editing" className="scroll-mt-24 pt-32 sm:pt-44">
      <Reveal className={wrap}>
        <h2 className={`${h2} max-w-2xl`}>Same footage, different result</h2>
        <p className="mt-5 max-w-md leading-relaxed text-ink/50">
          Two clips I was handed, raw next to my edit. The third was never filmed at all. Turn the sound on.
        </p>
      </Reveal>
      {/* Swipeable on phones, three across from tablet up */}
      <div className="mx-auto mt-12 flex max-w-6xl snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-8">
        {edits.map((e, i) => (
          <Reveal key={e.title} delay={0.08 * i} className="w-[72%] shrink-0 snap-start sm:w-auto">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#f1efea] sm:rounded-3xl">
              <Media media={e.media} alt={e.title} sizes="(min-width: 640px) 360px, 72vw" sound />
            </div>
            <p className="mt-4 font-medium text-ink">{e.title}</p>
            <p className="mt-0.5 text-sm text-ink/45">{e.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** AI photoshoots: tap any to see it big. */
function Photoshoots() {
  return (
    <section id="photoshoots" className={`${wrap} scroll-mt-24 pt-32 sm:pt-44`}>
      <Reveal>
        <h2 className={`${h2} max-w-2xl`}>Studio photoshoots, without the studio</h2>
        <p className="mt-5 max-w-md leading-relaxed text-ink/50">
          No photographer, no booking, no waiting two weeks for edits. Tap one to look closer.
        </p>
      </Reveal>
      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {photoshoots.map((p, i) => (
          <Reveal key={p.media.src} delay={0.06 * i}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-ink/5 transition-transform duration-500 ease-out-soft hover:scale-[0.98] sm:rounded-3xl">
              <Media media={p.media} alt={`AI photoshoot: ${p.title.toLowerCase()}`} sizes="(min-width: 1024px) 280px, 48vw" expand={p.title} />
            </div>
            <p className="mt-4 font-medium text-ink">{p.title}</p>
            <p className="mt-0.5 text-sm text-ink/45">{p.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** "Where are you starting from?" */
function Start() {
  return (
    <section className={`${wrap} pt-32 sm:pt-44`}>
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal>
          <h2 className={h2}>Where are you starting from?</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Paths />
        </Reveal>
      </div>
    </section>
  );
}

/** "Where does the money come from?" */
function Earn() {
  return (
    <section className={`${wrap} pt-32 sm:pt-44`}>
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className={h2}>
            Where does the money come from?
          </h2>
          <p className="mt-5 max-w-xs leading-relaxed text-ink/50">
            Start with the one that fits you. You can add the rest later.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="border-b border-ink/10">
            {earn.map((e) => (
              <li key={e.title} className="grid gap-x-8 gap-y-1.5 border-t border-ink/10 py-6 sm:grid-cols-[13rem_1fr]">
                <h3 className="text-lg font-semibold tracking-[-0.02em]">{e.title}</h3>
                <p className="leading-relaxed text-ink/55">{e.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/** The class: every lesson as a card with an example, the same way the work is shown. */
function Learn() {
  return (
    <section id="learn" className={`${wrap} scroll-mt-24 pt-32 sm:pt-44`}>
      <Reveal>
        <h2 className={`${h2} max-w-2xl`}>Here&apos;s what I&apos;ll teach you</h2>
        <p className="mt-5 max-w-md leading-relaxed text-ink/50">
          Apps change every month, so I won&apos;t just show you buttons. I&apos;ll teach you to think like a
          director, so you can use whatever comes next. Tap a lesson to see an example.
        </p>
      </Reveal>
      <ol className="mt-12 grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
        {curriculum.map((c, i) => (
          <li key={c.title}>
            <Reveal delay={0.05 * (i % 4)}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink/5 transition-transform duration-500 ease-out-soft hover:scale-[0.98] sm:rounded-3xl">
                {c.media ? (
                  <Media media={c.media} alt={c.title} sizes="(min-width: 1024px) 270px, (min-width: 640px) 31vw, 46vw" small expand={c.title} />
                ) : (
                  c.art && <LessonArt art={c.art} />
                )}
              </div>
              <h3 className="mt-4 flex gap-2 font-medium text-ink">
                <span className="text-brand tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  {c.title}
                  {c.bonus && (
                    <span className="ml-2 rounded-md bg-brand px-1.5 py-0.5 align-[2px] text-[11px] font-semibold text-on-brand">Bonus</span>
                  )}
                </span>
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink/45">{c.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Hire() {
  return (
    <section id="hire" className="scroll-mt-24 px-3 pt-32 sm:px-5 sm:pt-44">
      <Reveal className="mx-auto max-w-[78rem] rounded-[2rem] bg-brand px-6 py-14 text-on-brand sm:px-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <h2 className={`${h2} max-w-md`}>Need content for your brand? Work with me.</h2>
            <p className="mt-5 max-w-sm leading-relaxed text-white/80">
              You don&apos;t need a film crew to look like a big brand. Tell me what you&apos;re selling,
              and I&apos;ll handle the idea, the models, the scenes and the edit.
            </p>
            <ol className="mt-8 space-y-2.5">
              {hireSteps.map((step, i) => (
                <li key={step} className="flex items-center gap-3 text-white/90">
                  <span className="grid size-7 place-items-center rounded-full bg-white/15 text-sm font-semibold tabular-nums">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <a
              href={hire.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-4 font-medium text-[#111111] transition-transform duration-500 ease-out-soft hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
            >
              Start a project <Arrow />
            </a>
          </div>
          <ul className="border-b border-white/20 self-end">
            {services.map((s) => (
              <li key={s.title} className="border-t border-white/20 py-4 text-lg font-medium tracking-[-0.01em]">
                {s.title}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

function About() {
  return (
    <section id="about" className={`${wrap} scroll-mt-24 pt-32 sm:pt-44`}>
      <div className="grid items-center gap-12 md:grid-cols-[0.8fr_1fr] md:gap-20">
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] bg-ink/[0.04]">
            {about.photo ? (
              <Image src={about.photo} alt={`${about.name}, ${about.role.toLowerCase()}`} fill sizes="(min-width: 768px) 384px, 90vw" className="object-cover object-[50%_30%]" />
            ) : (
              <p className="absolute inset-0 grid place-items-center text-sm text-ink/35">Your photo goes here</p>
            )}
          </div>
          <p className="mx-auto mt-4 flex max-w-sm flex-wrap items-center justify-between gap-x-4 gap-y-0.5 text-sm">
            <span className="font-medium whitespace-nowrap text-ink">{about.name}</span>
            <span className="whitespace-nowrap text-ink/45">{about.role}</span>
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className={h2}>
            Hi, I&apos;m <span className="text-brand">{about.firstName}.</span>
          </h2>
          {about.bio.map((p, i) => (
            <p key={p} className={`mt-5 max-w-md leading-relaxed ${i === 0 ? "text-lg text-ink/85" : "text-ink/60"}`}>
              {p}
            </p>
          ))}
          <a href={hire.url} target="_blank" rel="noopener noreferrer" className="group mt-8 inline-flex items-center gap-2 font-medium text-ink">
            Work with me <Arrow />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section id="faq" className={`${wrap} scroll-mt-24 pt-32 sm:pt-44`}>
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal>
          <h2 className={h2}>Questions</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Faq />
        </Reveal>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className={`${wrap} pt-36 pb-28 text-center sm:pt-48 sm:pb-36`}>
      <Reveal>
        <h2 className="mx-auto max-w-4xl text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.95] font-semibold tracking-[-0.06em]">
          You made it <span className="text-brand">to the end.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-sm leading-relaxed text-balance text-ink/50">
          Most people don&apos;t. Joining is free, and leaving takes one tap.
        </p>
        <div className="mt-10">
          <JoinButton center />
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className={`${wrap} flex flex-col items-center justify-between gap-5 border-t border-ink/10 py-10 text-sm text-ink/50 sm:flex-row`}>
      <Logo />
      <p>© 2027 TC Studio</p>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <div className="overflow-x-clip">
          <Hero />
        </div>
        <Work />
        <Edits />
        <Photoshoots />
        <Start />
        <Learn />
        <Earn />
        <Hire />
        <About />
        <Questions />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
