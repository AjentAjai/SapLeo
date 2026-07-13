import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { getTestimonials } from "@/lib/supabase/content";

export async function TestimonialsSection() {
  const testimonials = await getTestimonials();

  return (
    <Section className="bg-[#f7f2ea] text-stone-900">
      <Container className="py-20 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.35em] text-[#9a6f00] uppercase">
            Testimonials
          </p>
          <Heading as="h2" size="lg" className="mt-3 text-stone-950">
            Trusted by professionals who value clear direction.
          </Heading>
        </div>

        {testimonials.length > 0 ? (
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="rounded-[1.5rem] border border-stone-200 bg-white/80 p-8 shadow-sm backdrop-blur"
              >
                <p className="text-lg leading-8 text-stone-700">
                  &ldquo;{testimonial.testimonial}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="font-semibold text-stone-950">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-stone-500">
                    {[testimonial.role, testimonial.company]
                      .filter(Boolean)
                      .join(" • ")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-[1.5rem] border border-dashed border-stone-300 bg-white/70 p-8 text-stone-600">
            Testimonials will appear here once content is added.
          </div>
        )}
      </Container>
    </Section>
  );
}
