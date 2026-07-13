import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { about } from "@/lib/data/about";

export function MentorSection() {
  return (
    <Section className="bg-[#f7f2ea] text-stone-900">
      <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
        <div className="rounded-[2rem] border border-stone-200 bg-white/80 p-8 shadow-[0_20px_70px_-35px_rgba(0,0,0,0.35)] backdrop-blur">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#d4af37]/15 text-2xl font-semibold text-[#9a6f00]">
            D
          </div>
          <Heading as="h2" size="lg" className="mt-6 text-stone-950">
            {about.mentorTitle}
          </Heading>
          <p className="mt-4 text-lg leading-8 text-stone-600">
            {about.mentorIntro}
          </p>
        </div>
        <div className="grid gap-4">
          {about.mentorPoints.map((point) => (
            <div
              key={point}
              className="rounded-[1.25rem] border border-stone-200 bg-white p-5 shadow-sm transition-transform duration-300 hover:-translate-y-1"
            >
              <p className="text-base font-medium text-stone-900">{point}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
