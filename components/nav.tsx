"use client";

import { motion } from "motion/react";
import { site, waitlist } from "@/lib/content";
import { ease } from "./reveal";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "#work", label: "Work" },
  { href: "#learn", label: "The class" },
  { href: "#hire", label: "Hire me" },
  { href: "#about", label: "About" },
];

export function Logo() {
  return (
    <a
      href="#top"
      className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight whitespace-nowrap text-ink"
    >
      <span className="grid size-8 place-items-center rounded-full bg-brand">
        <svg
          viewBox="0 0 24 24"
          className="ml-0.5 size-3.5 fill-white"
          aria-hidden
        >
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
        </svg>
      </span>
      {site.name}
    </a>
  );
}

export function Nav() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease, delay: 0.1 }}
      className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5"
    >
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full bg-surface/80 pr-2 pl-4 shadow-[0_8px_30px_-16px_rgb(0_0_0/0.25)] ring-1 ring-ink/10 backdrop-blur-xl">
        <div className="flex items-center gap-8">
          <Logo />
          <ul className="hidden items-center gap-7 text-[15px] text-ink/65 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="transition-colors duration-300 hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <a
            href={waitlist.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-brand px-4 py-2.5 text-[15px] font-medium whitespace-nowrap text-on-brand sm:px-5 transition-transform duration-500 ease-out-soft hover:-translate-y-px active:translate-y-0 active:scale-[0.98]"
          >
            <span className="sm:hidden">Join</span>
            <span className="hidden sm:inline">Join the waitlist</span>
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
