import { waitlist } from "@/lib/content";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

/** Joins the waitlist: opens the WhatsApp group. */
export function JoinButton({ id, center = false }: { id?: string; center?: boolean }) {
  return (
    <div id={id} className={`scroll-mt-32 ${center ? "flex flex-col items-center" : ""}`}>
      <a
        href={waitlist.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-3 rounded-full bg-brand py-4 pr-7 pl-5 text-[17px] font-medium text-on-brand shadow-[0_14px_30px_-14px_rgb(229_22_43/0.7)] transition-transform duration-500 ease-out-soft hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
      >
        <WhatsAppIcon className="size-6" />
        Join the waitlist on WhatsApp
      </a>
      <p className={`mt-4 text-sm text-ink/50 ${center ? "" : "pl-1"}`}>It&apos;s free. You&apos;ll hear the class date before anyone else.</p>
    </div>
  );
}
