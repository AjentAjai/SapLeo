import { FaqSection } from "@/components/sections/faq-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ManifestoSection } from "@/components/sections/manifesto-section";
import { MentorSection } from "@/components/sections/mentor-section";
import { PathSection } from "@/components/sections/path-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { WhySection } from "@/components/sections/why-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ManifestoSection />
      <MentorSection />
      <ServicesSection />
      <PathSection />
      <WhySection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
