import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { BRAND } from "@/lib/content";
import ByOpticks from "@/components/site/ByOpticks";

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#testimonials", label: "Stories" },
  { href: "#book-call", label: "Book a call" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-nav"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a0b0c]/85 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-4 flex items-center justify-between">
        <a
          href="#top"
          data-testid="nav-brand"
          className="flex items-center gap-3 group"
        >
          <img
            src={BRAND.logo}
            alt="The Crowd's Cut by OPTICKS"
            className="h-[60px] w-[60px] object-contain rounded-sm"
          />
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-serif text-lg tracking-wide text-[#fdfcf0]">
              The Crowd&rsquo;s Cut
            </span>
            <ByOpticks className="text-[9px] mt-0.5" asLink={false} />
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-[11px] tracking-[0.22em] uppercase text-[#a1a4ab] hover:text-[#d4af37] transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://calendly.com/hello-opticks/30min"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="nav-book-cta"
            className="text-[11px] tracking-[0.22em] uppercase bg-[#d4af37] hover:bg-[#c5a059] text-[#0a0b0c] font-semibold px-5 py-3 rounded-sm transition-all duration-300"
          >
            Book now
          </a>
        </nav>

        <button
          data-testid="nav-mobile-toggle"
          onClick={() => setOpen((s) => !s)}
          className="md:hidden text-[#fdfcf0] p-2"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          data-testid="nav-mobile-panel"
          className="md:hidden bg-[#0a0b0c] border-t border-white/5"
        >
          <div className="px-6 py-6 flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm tracking-[0.2em] uppercase text-[#a1a4ab] hover:text-[#d4af37]"
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://calendly.com/hello-opticks/30min"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              data-testid="nav-mobile-book-cta"
              className="text-sm tracking-[0.2em] uppercase bg-[#d4af37] text-[#0a0b0c] font-semibold px-5 py-3 rounded-sm text-center"
            >
              Book now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
