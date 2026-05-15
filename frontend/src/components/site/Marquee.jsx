import { MARQUEE_TAGS } from "@/lib/content";

export default function Marquee() {
  // Duplicate the list so the keyframes can scroll seamlessly
  const items = [...MARQUEE_TAGS, ...MARQUEE_TAGS];
  return (
    <section
      data-testid="marquee-section"
      aria-label="What we make"
      className="relative bg-[#0a0b0c] border-y border-[#fdfcf0]/10 py-6 overflow-hidden"
    >
      <div className="marquee-track flex gap-12 whitespace-nowrap">
        {items.map((t, i) => (
          <span
            key={i}
            data-testid={`marquee-tag-${i}`}
            className="inline-flex items-center gap-6 font-serif text-2xl lg:text-3xl text-[#fdfcf0]/90"
          >
            {t}
            <span className="text-[#d4af37]" aria-hidden>
              ✸
            </span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .marquee-track {
          width: max-content;
          animation: marquee 38s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `}</style>
    </section>
  );
}
