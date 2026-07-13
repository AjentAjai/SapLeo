import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { about } from "@/lib/data/about";

export function ManifestoSection() {
  return (
    <Section className="border-y border-white/10 bg-[#0b0b0b] text-white">
      <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:py-28">
        <div className="space-y-4">
          <p className="text-sm font-semibold tracking-[0.35em] text-[#d4af37] uppercase">
            Philosophy
          </p>
          <Heading as="h2" size="lg" className="max-w-xl text-white">
            {about.title}
          </Heading>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-[0_20px_70px_-35px_rgba(0,0,0,0.75)] backdrop-blur">
          <p className="text-lg leading-9 text-stone-200 sm:text-xl">
            {about.body}
          </p>
        </div>
      </Container>
    </Section>
  );
}
