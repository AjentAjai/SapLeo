import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getFaqs } from "@/lib/supabase/content";

export async function FaqSection() {
  const faqs = await getFaqs();

  return (
    <Section className="bg-[#111111] text-white">
      <Container className="py-20 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.35em] text-[#d4af37] uppercase">
            FAQ
          </p>
          <Heading as="h2" size="lg" className="mt-3 text-white">
            Questions that matter before you decide.
          </Heading>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((item) => (
            <details
              key={item.id}
              className="group rounded-[1.25rem] border border-white/10 bg-white/10 p-6 backdrop-blur"
            >
              <summary className="cursor-pointer list-none text-base font-semibold text-white">
                {item.question}
              </summary>
              <p className="mt-3 text-sm leading-7 text-stone-300">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}
