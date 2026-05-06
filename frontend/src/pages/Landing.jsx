import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import HowItWorks from "@/components/site/HowItWorks";
import Pricing from "@/components/site/Pricing";
import Testimonials from "@/components/site/Testimonials";
import BookCall from "@/components/site/BookCall";
import FAQ from "@/components/site/FAQ";
import CtaFooter from "@/components/site/CtaFooter";

export default function Landing() {
  return (
    <main data-testid="landing-page" className="bg-[#0a0b0c] text-[#fdfcf0]">
      <Nav />
      <Hero />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <BookCall />
      <FAQ />
      <CtaFooter />
    </main>
  );
}
