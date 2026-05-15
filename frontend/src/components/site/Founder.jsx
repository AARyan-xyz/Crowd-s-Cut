import { FOUNDER } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";
import { Linkedin, MapPin } from "lucide-react";

export default function Founder() {
  const ref = useReveal();
  return (
    <section
      id="founder"
      data-testid="founder-section"
      className="relative bg-[#0a0b0c] py-24 md:py-36 overflow-hidden"
    >
      {/* Ambient gold corner */}
      <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.06),transparent_60%)] pointer-events-none" />

      <div ref={ref} className="reveal relative max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 overflow-hidden border border-[#fdfcf0]/10">
              <img
                src={FOUNDER.photo}
                alt={`${FOUNDER.name}, ${FOUNDER.role}`}
                data-testid="founder-photo"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-[#d4af37]/15 pointer-events-none" />
            </div>
            <div className="flex items-center gap-2 mt-6 text-[11px] tracking-[0.25em] uppercase text-[#a1a4ab]">
              <MapPin size={12} className="text-[#d4af37]" />
              {FOUNDER.location} — Delivering globally
            </div>
          </div>

          {/* Bio */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-[#d4af37]" />
              <span className="text-[11px] tracking-[0.3em] uppercase text-[#d4af37]">
                ✦ Founder
              </span>
            </div>
            <h2
              data-testid="founder-name"
              className="font-serif text-5xl sm:text-6xl lg:text-7xl text-[#fdfcf0] leading-[0.95] tracking-tight mb-4"
            >
              {FOUNDER.name}.
            </h2>
            <p className="text-[#d4af37] text-sm tracking-[0.2em] uppercase mb-10">
              {FOUNDER.role}
            </p>

            <div className="space-y-6 text-[#d7d5c8] text-base lg:text-lg leading-relaxed max-w-2xl">
              {FOUNDER.bio.map((p, i) => (
                <p key={i} data-testid={`founder-bio-${i}`}>
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href={FOUNDER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="founder-linkedin"
                className="inline-flex items-center gap-3 border border-[#d4af37]/50 hover:border-[#d4af37] text-[#fdfcf0] hover:text-[#d4af37] px-6 py-3 rounded-sm text-xs tracking-[0.22em] uppercase transition-all duration-300"
              >
                <Linkedin size={14} strokeWidth={1.5} />
                Connect on LinkedIn
              </a>
              <a
                href="#book-call"
                data-testid="founder-book-cta"
                className="inline-flex items-center gap-3 bg-[#d4af37] hover:bg-[#c5a059] text-[#0a0b0c] px-6 py-3 rounded-sm text-xs tracking-[0.22em] uppercase font-semibold transition-all duration-300"
              >
                Book a call with Adrian
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
