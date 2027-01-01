/** The TC mark: a T, and a C that doubles as a play button. */
export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="11" fill="var(--brand)" />
      <g fill="#fff">
        <rect x="7.5" y="12" width="12" height="3.6" rx="1.4" />
        <rect x="11.7" y="12" width="3.6" height="16" rx="1.6" />
      </g>
      <path d="M30.6 15.1A6.3 6.3 0 1 0 30.6 24.9" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M25.2 17.7v4.6a.6.6 0 0 0 .9.5l3.7-2.3a.6.6 0 0 0 0-1l-3.7-2.3a.6.6 0 0 0-.9.5Z" fill="#fff" />
    </svg>
  );
}

export function Logo() {
  return (
    <a href="#top" aria-label="TC Studio" className="flex items-center gap-2 text-[17px] font-semibold tracking-[-0.025em] whitespace-nowrap text-ink">
      <LogoMark />
      {/* The mark already says TC, so the word beside it is just "Studio". */}
      <span aria-hidden>Studio</span>
    </a>
  );
}
