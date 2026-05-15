import { useEffect } from "react";
import { BRAND } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";
import { Calendar, Clock, Video } from "lucide-react";

export default function BookCall() {
  const headRef = useReveal();
  const frameRef = useReveal();

  useEffect(() => {
    // Load Calendly inline widget CSS for a nicer embed. The iframe fallback
    // already renders if the script fails or is blocked.
    const id = "calendly-widget-css";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href = "https://assets.calendly.com/assets/external/widget.css";
      document.head.appendChild(link);
    }
  }, []);

  return (
    <section
      id="book-call"
      data-testid="book-call-section"
      className="relative py-24 md:py-36 bg-[#121417] overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent" />

      {/* Ambient gold */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-10 right-0 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.08),transparent_60%)]" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column — pitch */}
          <div ref={headRef} className="reveal lg:col-span-5 lg:sticky lg:top-28">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-[#d4af37]" />
              <span className="text-[11px] tracking-[0.3em] uppercase text-[#d4af37]">
                ☎ Talk to us first
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#fdfcf0] leading-[1.05] tracking-tight mb-6">
              Book a free{" "}
              <span className="italic text-[#d4af37]">30-minute call.</span>
            </h2>
            <p className="text-[#a1a4ab] text-base lg:text-lg leading-relaxed mb-8">
              Not sure which package fits your event? Jump on a no-obligation
              call with the team. We&rsquo;ll walk you through the process,
              review your footage plan, and help you pick the right cut.
            </p>

            <ul className="space-y-4 mb-10">
              <li
                data-testid="book-call-perk-0"
                className="flex items-start gap-4 text-[#d7d5c8]"
              >
                <Clock
                  size={20}
                  strokeWidth={1.5}
                  className="text-[#d4af37] mt-0.5 shrink-0"
                />
                <span>30 minutes, on your schedule</span>
              </li>
              <li
                data-testid="book-call-perk-1"
                className="flex items-start gap-4 text-[#d7d5c8]"
              >
                <Video
                  size={20}
                  strokeWidth={1.5}
                  className="text-[#d4af37] mt-0.5 shrink-0"
                />
                <span>We&rsquo;ll review past work and answer anything</span>
              </li>
              <li
                data-testid="book-call-perk-2"
                className="flex items-start gap-4 text-[#d7d5c8]"
              >
                <Calendar
                  size={20}
                  strokeWidth={1.5}
                  className="text-[#d4af37] mt-0.5 shrink-0"
                />
                <span>No commitment — just honest advice</span>
              </li>
            </ul>

            <a
              href={BRAND.calendly}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="book-call-external-link"
              className="inline-flex items-center gap-3 border border-[#d4af37]/50 hover:border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0a0b0c] px-7 py-4 rounded-sm text-xs tracking-[0.22em] uppercase font-semibold transition-all duration-300"
            >
              Open full scheduler
              <span>↗</span>
            </a>
          </div>

          {/* Right column — Calendly embed */}
          <div
            ref={frameRef}
            className="reveal lg:col-span-7 border border-[#fdfcf0]/10 bg-[#0a0b0c] p-2 sm:p-3"
            data-testid="book-call-embed-wrap"
          >
            <iframe
              title="Book a call with OPTICKS"
              data-testid="book-call-iframe"
              src={BRAND.calendly}
              className="w-full h-[720px] bg-[#0a0b0c]"
              frameBorder="0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
