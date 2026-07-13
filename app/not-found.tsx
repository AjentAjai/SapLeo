import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";

export default function NotFound() {
  return (
    <Section className="bg-[#060606] text-white">
      <Container className="py-24 sm:py-28">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-white/10 bg-white/8 p-8 text-center shadow-[0_20px_80px_-45px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <p className="text-sm font-semibold tracking-[0.35em] text-[#d4af37] uppercase">
            Not found
          </p>
          <Heading as="h1" size="lg" className="mt-4 text-white">
            This page does not exist
          </Heading>
          <p className="mt-4 text-base leading-7 text-stone-300">
            The link may be broken or the page may have been removed.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              className="bg-[#d4af37] text-stone-950 hover:bg-[#e2bf53]"
            >
              <Link href="/">Go home</Link>
            </Button>
            <Button
              asChild
              variant="secondary"
              className="border-white/20 bg-white/10 text-white hover:bg-white/20"
            >
              <Link href="/book">Book a call</Link>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
