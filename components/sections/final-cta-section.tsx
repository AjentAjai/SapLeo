import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { routes } from "@/lib/constants/routes";
import { getSiteSettings } from "@/lib/supabase/content";
import Link from "next/link";

export async function FinalCtaSection() {
  const settings = await getSiteSettings();
  const whatsappDigits = settings.whatsapp_number.replace(/\D/g, "");

  return (
    <Section className="bg-[linear-gradient(135deg,_#0a0a0a_0%,_#151515_100%)] text-white">
      <Container className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/10 bg-white/10 p-8 text-center shadow-[0_30px_90px_-35px_rgba(0,0,0,0.65)] backdrop-blur">
          <p className="text-sm font-semibold tracking-[0.35em] text-[#d4af37] uppercase">
            Next step
          </p>
          <Heading as="h2" size="lg" className="mt-4 text-white">
            Ready to Build Your SAP Career With Clarity?
          </Heading>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              className="bg-[#d4af37] text-stone-950 hover:bg-[#e2bf53]"
            >
              <Link href={routes.book}>Continue to Choose a Time &rarr;</Link>
            </Button>
            {whatsappDigits ? (
              <Button
                variant="secondary"
                asChild
                className="border-white/20 bg-white/10 text-white hover:bg-white/20"
              >
                <Link href={`https://wa.me/${whatsappDigits}`}>
                  Message on WhatsApp
                </Link>
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </Section>
  );
}
