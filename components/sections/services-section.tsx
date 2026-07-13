import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { services } from "@/lib/data/services";

export function ServicesSection() {
  return (
    <Section className="bg-[#111111] text-white">
      <Container className="py-20 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.35em] text-[#d4af37] uppercase">
            Mentorship areas
          </p>
          <Heading as="h2" size="lg" className="mt-3 text-white">
            Focused support for the work that matters most.
          </Heading>
          <p className="mt-4 text-lg leading-8 text-stone-300">
            Each area is designed to build confidence in the way you think,
            explain, and present yourself in SAP roles.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-[1.5rem] border border-white/10 bg-white/10 p-6 shadow-[0_20px_70px_-40px_rgba(0,0,0,0.8)] backdrop-blur transition-transform duration-300 hover:-translate-y-1"
            >
              <h3 className="text-lg font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-stone-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
