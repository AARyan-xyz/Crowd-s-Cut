import { BRAND } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";
import ByOpticks from "@/components/site/ByOpticks";

export default function CtaFooter() {
  const ref = useReveal();
  return (
    <footer
      data-testid="footer-section"
      className="relative pt-24 md:pt-36 pb-10 bg-[#0a0b0c] border-t border-[#fdfcf0]/8 overflow-hidden"
    >
      {/* Ambient gold glow */}
      <div className="absolute inset-x-0 top-0 h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_70%)] pointer-events-none" />

      <div ref={ref} className="reveal relative max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="text-center mb-16">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4af37] mb-6">
            Ready to book?
          </p>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-8xl xl:text-9xl leading-[0.95] tracking-tight text-[#fdfcf0] mb-10">
            Your film starts
            <br />
            <span className="italic text-[#d4af37]">with an email.</span>
          </h2>
          <a
            href={`mailto:${BRAND.email}`}
            data-testid="footer-email-cta"
            className="inline-block font-serif text-2xl sm:text-3xl lg:text-5xl text-[#d4af37] gold-link"
          >
            {BRAND.email}
          </a>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#book-call"
              data-testid="footer-cta-calendly"
              className="bg-[#d4af37] hover:bg-[#c5a059] text-[#0a0b0c] font-semibold px-8 py-4 rounded-sm text-xs tracking-[0.22em] uppercase transition-all duration-300"
            >
              Book a call
            </a>
            <a
              href="#pricing"
              data-testid="footer-cta-packages"
              className="border border-[#d4af37]/50 hover:border-[#d4af37] text-[#fdfcf0] px-8 py-4 rounded-sm text-xs tracking-[0.22em] uppercase transition-all duration-300"
            >
              View packages
            </a>
            <a
              href="#how-it-works"
              data-testid="footer-cta-how"
              className="border border-[#d4af37]/50 hover:border-[#d4af37] text-[#fdfcf0] px-8 py-4 rounded-sm text-xs tracking-[0.22em] uppercase transition-all duration-300"
            >
              How it works
            </a>
          </div>
        </div>

        <div className="pt-10 border-t border-[#fdfcf0]/8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src={BRAND.logo}
              alt="The Crowd's Cut by OPTICKS"
              className="h-12 w-12 object-contain rounded-sm"
            />
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-base tracking-wide text-[#fdfcf0]">
                The Crowd&rsquo;s Cut
              </span>
              <ByOpticks className="text-[9px] mt-0.5" />
            </span>
          </div>
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#a1a4ab] text-center">
            Every angle. One perfect story.
          </p>
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#a1a4ab]">
            © {new Date().getFullYear()} The Crowd&rsquo;s Cut · A{" "}
            <a
              href={BRAND.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-opticks-link"
              className="text-[#d4af37] hover:text-[#c5a059]"
            >
              OPTICKS
            </a>{" "}
            production
          </p>
        </div>
      </div>
    </footer>
  );
}
