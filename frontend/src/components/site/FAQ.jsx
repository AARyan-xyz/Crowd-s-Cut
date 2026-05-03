import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";

export default function FAQ() {
  const headRef = useReveal();
  const listRef = useReveal();
  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="relative py-24 md:py-36 bg-[#0a0b0c]"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <div ref={headRef} className="reveal mb-16 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-12 bg-[#d4af37]" />
            <span className="text-[11px] tracking-[0.3em] uppercase text-[#d4af37]">
              Questions
            </span>
            <span className="h-px w-12 bg-[#d4af37]" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#fdfcf0] leading-[1.05] tracking-tight">
            Answered before you ask.
          </h2>
        </div>

        <div ref={listRef} className="reveal">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((item, idx) => (
              <AccordionItem
                key={idx}
                value={`item-${idx}`}
                data-testid={`faq-item-${idx}`}
                className="border-b border-[#fdfcf0]/10"
              >
                <AccordionTrigger
                  data-testid={`faq-trigger-${idx}`}
                  className="tcc-faq-trigger font-serif text-xl lg:text-2xl text-[#fdfcf0] hover:text-[#d4af37] hover:no-underline py-6 text-left"
                >
                  {item.q}
                </AccordionTrigger>
                <AccordionContent
                  data-testid={`faq-content-${idx}`}
                  className="text-[#a1a4ab] text-base lg:text-lg leading-relaxed pb-6 pr-10"
                >
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-16 text-center">
          <p className="text-[#a1a4ab] text-sm tracking-wider mb-4">
            Still have questions?
          </p>
          <a
            href="mailto:adrian@mrryan.co.uk"
            data-testid="faq-contact-email"
            className="font-serif text-2xl lg:text-3xl text-[#d4af37] gold-link"
          >
            adrian@mrryan.co.uk
          </a>
        </div>
      </div>
    </section>
  );
}
