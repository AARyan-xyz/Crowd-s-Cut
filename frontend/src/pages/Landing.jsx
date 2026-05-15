import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import HowItWorks from "@/components/site/HowItWorks";
import Pricing from "@/components/site/Pricing";
import Founder from "@/components/site/Founder";
import Partners from "@/components/site/Partners";
import Testimonials from "@/components/site/Testimonials";
import BookCall from "@/components/site/BookCall";
import FAQ from "@/components/site/FAQ";
import CtaFooter from "@/components/site/CtaFooter";

export default function Landing() {
  return (
    <main data-testid="landing-page" className="bg-[#0a0b0c] text-[#fdfcf0]">
      <Nav />
      <Hero />
      <Marquee />
      <HowItWorks />
      <Pricing />
      <Founder />
      <Partners />
      <Testimonials />
      <BookCall />
      <FAQ />
      <CtaFooter />
    </main>
  );
}
