import { MessageCircle } from "lucide-react";

export default function WhatsAppFab() {
  return (
    <a
      data-testid="whatsapp-fab"
      href="https://wa.me/9289275622?text=Hello%20Nadim%20Farm%20House!%20I%20have%20a%20question%20about%20your%20products."
      target="_blank"
      rel="noreferrer"
      className="
        fixed bottom-5 right-5 z-50
        group inline-flex items-center gap-3
        rounded-full border border-emerald-400/25
        bg-gradient-to-b from-emerald-500 to-emerald-600
        px-4 py-3 text-white shadow-[var(--shadow-lg)]
        transition-all duration-300 ease-out
        hover:-translate-y-1 hover:shadow-[var(--shadow-xl)]
        focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400/25
      "
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <span className="grid h-10 w-10 place-items-center rounded-full bg-white/14 ring-1 ring-white/18 transition-transform duration-300 group-hover:rotate-[-6deg]">
        <MessageCircle className="h-5 w-5" />
      </span>
      <span className="hidden text-sm font-semibold tracking-wide sm:block">
        WhatsApp Us
      </span>
    </a>
  );
}
