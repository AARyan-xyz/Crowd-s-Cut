import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";

function TestimonialCard({ t, idx }) {
  const ref = useReveal();
  return (
    <figure
      ref={ref}
      data-testid={`testimonial-${idx}`}
      className="reveal relative p-8 lg:p-10 bg-[#1a1d21]/70 border border-[#fdfcf0]/8 hover:border-[#d4af37]/40 transition-colors duration-500"
      style={{ transitionDelay: `${idx * 90}ms` }}
    >
      <Quote
        size={36}
        strokeWidth={1}
        className="text-[#d4af37]/50 mb-4"
      />
      <blockquote className="font-serif text-xl lg:text-2xl text-[#fdfcf0] leading-snug italic mb-8">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <div className="flex items-center justify-between pt-6 border-t border-[#fdfcf0]/10">
        <figcaption>
          <div className="text-[#fdfcf0] font-medium text-sm">{t.name}</div>
          <div className="text-[#a1a4ab] text-xs tracking-[0.15em] uppercase mt-1">
            {t.occasion}
          </div>
        </figcaption>
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              fill="#d4af37"
              className="text-[#d4af37]"
            />
          ))}
        </div>
      </div>
    </figure>
  );
}

export default function Testimonials() {
  const headRef = useReveal();
  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="relative py-24 md:py-36 bg-[#121417] overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent" />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div ref={headRef} className="reveal max-w-3xl mb-20">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-px w-12 bg-[#d4af37]" />
            <span className="text-[11px] tracking-[0.3em] uppercase text-[#d4af37]">
              ✸ Stories
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#fdfcf0] leading-[1.05] tracking-tight">
            Films that made people{" "}
            <span className="italic text-[#d4af37]">cry, laugh, replay.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={i} t={t} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
