import { STEPS, BRAND } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";
import { UploadCloud, Scissors, Film } from "lucide-react";

const icons = [UploadCloud, Scissors, Film];

function StepCard({ step, idx }) {
  const ref = useReveal();
  const Icon = icons[idx];
  return (
    <div
      ref={ref}
      data-testid={`step-card-${step.number}`}
      className="reveal relative p-10 lg:p-12 border border-[#fdfcf0]/10 bg-[#121417]/60 backdrop-blur-sm hover:border-[#d4af37]/50 transition-all duration-500"
      style={{ transitionDelay: `${idx * 90}ms` }}
    >
      <div className="step-number text-[8rem] lg:text-[10rem] absolute -top-6 right-6 opacity-70 select-none pointer-events-none">
        {step.number}
      </div>
      <div className="relative z-10">
        <Icon
          className="text-[#d4af37] mb-8"
          size={28}
          strokeWidth={1.2}
        />
        <h3 className="font-serif text-3xl lg:text-4xl text-[#fdfcf0] leading-tight mb-4">
          {step.title}
        </h3>
        <p className="text-[#a1a4ab] leading-relaxed text-base lg:text-lg">
          {step.body}
        </p>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const headRef = useReveal();
  return (
    <section
      id="how-it-works"
      data-testid="how-it-works-section"
      className="relative py-24 md:py-36 bg-[#0a0b0c] overflow-hidden"
    >
      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none">
        <div className="h-full w-full bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div ref={headRef} className="reveal max-w-3xl mb-20">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-px w-12 bg-[#d4af37]" />
            <span className="text-[11px] tracking-[0.3em] uppercase text-[#d4af37]">
              ⚙ The process
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#fdfcf0] leading-[1.05] tracking-tight">
            Three steps between raw footage and{" "}
            <span className="italic text-[#d4af37]">a film you&rsquo;ll replay forever.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STEPS.map((step, idx) => (
            <StepCard key={step.number} step={step} idx={idx} />
          ))}
        </div>

        {/* Upload how-to strip */}
        <div className="mt-16 p-8 lg:p-10 border border-[#d4af37]/25 bg-gradient-to-br from-[#121417] to-[#0a0b0c] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4af37] mb-3">
              Uploading your footage
            </p>
            <p className="font-serif text-2xl lg:text-3xl text-[#fdfcf0] leading-snug">
              Drop everything into a Dropbox or WeTransfer folder, then send
              the link to{" "}
              <a
                href={`mailto:${BRAND.email}`}
                data-testid="howto-email-link"
                className="gold-link text-[#d4af37]"
              >
                {BRAND.email}
              </a>
            </p>
          </div>
          <a
            href="#pricing"
            data-testid="howto-cta"
            className="shrink-0 bg-[#d4af37] hover:bg-[#c5a059] text-[#0a0b0c] font-semibold px-7 py-4 rounded-sm text-xs tracking-[0.2em] uppercase transition-all duration-300"
          >
            Choose a package
          </a>
        </div>
      </div>
    </section>
  );
}
