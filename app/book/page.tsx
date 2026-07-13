import type { Metadata } from "next";
import { BookingForm } from "@/components/forms/booking-form";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Book a Call | Sapleo",
  description:
    "Book a free discovery call to discuss your SAP career goals and next steps.",
  alternates: {
    canonical: "/book",
  },
};

export default function BookPage() {
  return (
    <Section className="bg-[radial-gradient(circle_at_top_left,_rgba(212,175,55,0.16),_transparent_45%),linear-gradient(135deg,_#060606_0%,_#111111_100%)] text-white">
      <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
        <div className="space-y-6">
          <p className="text-sm font-semibold tracking-[0.35em] text-[#d4af37] uppercase">
            Discovery call
          </p>
          <Heading as="h1" size="lg" className="text-white">
            Let&apos;s Talk About Your SAP Career
          </Heading>
          <p className="text-lg leading-8 text-stone-300">
            Spend 30 minutes with Dileep discussing your goals, experience, and
            the best path forward. No sales pressure. Just honest guidance.
          </p>
        </div>
        <BookingForm />
      </Container>
    </Section>
  );
}
