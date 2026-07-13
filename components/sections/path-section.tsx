import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";

export function PathSection() {
  const steps = [
    "Discover your current level",
    "Understand the market",
    "Build SAP fundamentals",
    "Practice real scenarios",
    "Prepare for interviews",
    "Enter the job market with confidence",
  ];

  return (
    <Section className="bg-[#f7f2ea] text-stone-900">
      <Container className="py-20 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.35em] text-[#9a6f00] uppercase">
            The Sapleo Path
          </p>
          <Heading as="h2" size="lg" className="mt-3 text-stone-950">
            A transformation arc designed for clarity.
          </Heading>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step}
              className="rounded-[1.5rem] border border-stone-200 bg-white/80 p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d4af37]/15 text-sm font-semibold text-[#9a6f00]">
                0{index + 1}
              </div>
              <p className="mt-5 text-lg font-medium text-stone-900">{step}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
