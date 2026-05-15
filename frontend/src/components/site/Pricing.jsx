import { Check, Star } from "lucide-react";
import { PACKAGES, BRAND } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";

function PricingCard({ pkg, idx }) {
  const ref = useReveal();
  const featured = pkg.featured;
  return (
    <div
      ref={ref}
      data-testid={`pricing-card-${pkg.id}`}
      className={`reveal relative flex flex-col p-8 lg:p-10 border transition-all duration-500 ${
        featured
          ? "border-[#d4af37] bg-gradient-to-b from-[#1a1d21] to-[#121417] card-glow-featured lg:-translate-y-4"
          : "border-[#fdfcf0]/10 bg-[#121417] card-glow hover:border-[#d4af37]/50"
      }`}
      style={{ transitionDelay: `${idx * 100}ms` }}
    >
      {featured && (
        <div
          data-testid={`pricing-badge-${pkg.id}`}
          className="absolute -top-px left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#d4af37] text-[#0a0b0c] px-5 py-2 text-[10px] tracking-[0.25em] uppercase font-semibold"
        >
          Most popular
          <Star size={12} strokeWidth={2.5} fill="currentColor" />
        </div>
      )}

      <div className="mb-8 pt-4">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#d4af37] mb-3">
          Package {String(idx + 1).padStart(2, "0")}
        </p>
        <h3 className="font-serif text-3xl lg:text-4xl text-[#fdfcf0] leading-tight mb-3">
          {pkg.name}
        </h3>
        <p className="text-[#a1a4ab] text-sm leading-relaxed min-h-[3rem]">
          {pkg.tagline}
        </p>
      </div>

      <div className="mb-8 pb-8 border-b border-[#fdfcf0]/10">
        <div className="flex items-baseline gap-2">
          <span
            data-testid={`pricing-amount-${pkg.id}`}
            className={`font-serif text-6xl lg:text-7xl leading-none ${
              featured ? "gold-shimmer" : "text-[#fdfcf0]"
            }`}
          >
            {pkg.price}
          </span>
        </div>
        <p className="mt-3 text-xs tracking-[0.18em] uppercase text-[#a1a4ab]">
          {pkg.turnaround}
        </p>
      </div>

      <div className="mb-8 space-y-2">
        <div className="flex items-center justify-between text-xs tracking-wider">
          <span className="uppercase text-[#a1a4ab]">Format</span>
          <span className="text-[#d4af37] font-medium uppercase tracking-[0.15em]">
            {pkg.format}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs tracking-wider">
          <span className="uppercase text-[#a1a4ab]">Length</span>
          <span className="text-[#fdfcf0]">{pkg.length}</span>
        </div>
      </div>

      <ul className="space-y-3 mb-10 flex-1">
        {pkg.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-[#d7d5c8]">
            <Check
              size={16}
              strokeWidth={2}
              className="text-[#d4af37] mt-0.5 shrink-0"
            />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <a
        href={pkg.bookUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-testid={`pricing-book-${pkg.id}-button`}
        className={`block text-center px-6 py-4 rounded-sm text-xs tracking-[0.22em] uppercase font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
          featured
            ? "bg-[#d4af37] hover:bg-[#c5a059] text-[#0a0b0c]"
            : "border border-[#d4af37]/50 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0a0b0c]"
        }`}
      >
        Book {pkg.name}
      </a>
    </div>
  );
}

export default function Pricing() {
  const headRef = useReveal();
  return (
    <section
      id="pricing"
      data-testid="pricing-section"
      className="relative py-24 md:py-36 bg-[#0a0b0c] overflow-hidden"
    >
      {/* Top hairline */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl hairline" />

      {/* Radial glow */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.08)_0%,transparent_60%)]" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div ref={headRef} className="reveal max-w-3xl mx-auto text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-12 bg-[#d4af37]" />
            <span className="text-[11px] tracking-[0.3em] uppercase text-[#d4af37]">
              ✦ Pricing
            </span>
            <span className="h-px w-12 bg-[#d4af37]" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#fdfcf0] leading-[1.05] tracking-tight">
            Pick your cut.
            <br />
            <span className="italic text-[#d4af37]">We&rsquo;ll do the rest.</span>
          </h2>
          <p className="mt-6 text-[#a1a4ab] text-base lg:text-lg leading-relaxed">
            All packages include a 48-hour delivery guarantee, licensed music,
            and a cinematic colour grade. VAT inclusive. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 lg:items-start">
          {PACKAGES.map((pkg, idx) => (
            <PricingCard key={pkg.id} pkg={pkg} idx={idx} />
          ))}
        </div>

        <p
          data-testid="pricing-footnote"
          className="mt-12 text-center text-xs tracking-[0.15em] uppercase text-[#a1a4ab]"
        >
          Need something bespoke?{" "}
          <a
            href={`mailto:${BRAND.email}`}
            className="gold-link text-[#d4af37]"
          >
            Email us
          </a>{" "}
          — we tailor edits for any occasion.
        </p>
      </div>
    </section>
  );
}
