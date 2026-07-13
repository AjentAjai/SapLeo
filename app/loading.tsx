import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export default function Loading() {
  return (
    <Section className="bg-[#060606] text-white">
      <Container className="py-24 sm:py-28">
        <p className="text-sm tracking-[0.3em] text-stone-400 uppercase">
          Loading Sapleo
        </p>
      </Container>
    </Section>
  );
}
