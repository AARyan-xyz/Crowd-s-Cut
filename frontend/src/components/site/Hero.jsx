import { ChevronDown } from "lucide-react";
import { BRAND } from "@/lib/content";
import ByOpticks from "@/components/site/ByOpticks";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-[100svh] w-full overflow-hidden grain"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={BRAND.heroImage}
          alt="Wedding celebration with sparklers"
          className="w-full h-full object-cover"
          loading="eager"
        />
      </div>
      <div className="absolute inset-0 hero-vignette" />

      {/* Top hairline */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent" />

      <div className="relative z-10 min-h-[100svh] flex flex-col">
        {/* Spacer for nav */}
        <div className="h-24" />

        <div className="flex-1 flex items-center">
          <div className="w-full max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-9 xl:col-span-8">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8">
                <span className="flex items-center gap-4">
                  <span className="h-px w-12 bg-[#d4af37]" />
                  <span
                    data-testid="hero-overline"
                    className="text-[11px] tracking-[0.3em] uppercase text-[#d4af37] font-medium"
                  >
                    The Crowd&rsquo;s Cut
                  </span>
                </span>
                <ByOpticks className="text-[10px]" />
              </div>

              <h1
                data-testid="hero-headline"
                className="font-serif text-5xl sm:text-6xl lg:text-8xl xl:text-[9rem] leading-[0.95] tracking-tight text-[#fdfcf0]"
              >
                Every angle.
                <br />
                <span className="italic text-[#d4af37]">One perfect</span>{" "}
                story.
              </h1>

              <p
                data-testid="hero-sub"
                className="mt-8 max-w-2xl text-base sm:text-lg lg:text-xl text-[#d7d5c8]/85 leading-relaxed font-light"
              >
                Your guests already filmed the best moments of your wedding,
                birthday or anniversary. Send us the raw footage — we&rsquo;ll
                return a cinematic film{" "}
                <span className="text-[#fdfcf0] font-medium">
                  within 48 hours.
                </span>
              </p>

              <div className="mt-12 flex flex-col sm:flex-row gap-4">
                <a
                  href="#pricing"
                  data-testid="hero-cta-primary"
                  className="group inline-flex items-center justify-center gap-3 bg-[#d4af37] hover:bg-[#c5a059] text-[#0a0b0c] font-semibold px-8 py-5 rounded-sm text-sm tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5"
                >
                  View packages
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
                <a
                  href="#how-it-works"
                  data-testid="hero-cta-secondary"
                  className="inline-flex items-center justify-center gap-3 border border-[#d4af37]/40 hover:border-[#d4af37] text-[#fdfcf0] px-8 py-5 rounded-sm text-sm tracking-[0.18em] uppercase transition-all duration-300"
                >
                  How it works
                </a>
              </div>

              {/* Trust strip */}
              <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-3 text-xs tracking-[0.2em] uppercase text-[#a1a4ab]">
                <span className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#d4af37]" />
                  48-hour delivery
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#d4af37]" />
                  Dropbox &amp; WeTransfer
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#d4af37]" />
                  4K cinematic grade
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="pb-10 flex justify-center">
          <a
            href="#how-it-works"
            data-testid="hero-scroll-hint"
            className="flex flex-col items-center gap-2 text-[#a1a4ab] hover:text-[#d4af37] transition-colors"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase">
              Scroll
            </span>
            <ChevronDown size={16} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
