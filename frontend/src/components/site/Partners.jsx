import { PARTNERS } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";

export default function Partners() {
  const ref = useReveal();
  return (
    <section
      id="partners"
      data-testid="partners-section"
      className="relative bg-[#0a0b0c] py-20 md:py-24 border-t border-[#fdfcf0]/8"
    >
      <div ref={ref} className="reveal max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <p className="text-center text-[11px] tracking-[0.3em] uppercase text-[#a1a4ab] mb-10">
          OPTICKS — Worked with
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-8 items-center">
          {PARTNERS.map((p) => (
            <div
              key={p.name}
              data-testid={`partner-${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              className="flex items-center justify-center h-20 px-4 py-3 bg-[#fdfcf0] rounded-sm opacity-70 hover:opacity-100 transition-opacity duration-500"
            >
              <img
                src={p.src}
                alt={p.name}
                className="max-h-12 w-auto max-w-full object-contain"
                style={{ filter: "grayscale(1) contrast(1.05)" }}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
