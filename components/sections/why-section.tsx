import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";

export function WhySection() {
  const points = [
    "Personal attention",
    "Practical project explanation",
    "Honest feedback",
    "Interview-focused communication",
    "Resume and LinkedIn direction",
    "No fake guarantees",
  ];

  return (
    <Section className="bg-[#0b0b0b] text-white">
      <Container className="py-20 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.35em] text-[#d4af37] uppercase">
            Why it works
          </p>
          <Heading as="h2" size="lg" className="mt-3 text-white">
            Guidance that is clear, calm, and credible.
          </Heading>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {points.map((item) => (
            <div
              key={item}
              className="rounded-[1.25rem] border border-white/10 bg-white/10 p-5 backdrop-blur transition-transform duration-300 hover:-translate-y-1"
            >
              <p className="text-base font-medium text-white">{item}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
