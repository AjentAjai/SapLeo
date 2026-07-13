"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section className="bg-[#060606] text-white">
      <Container className="py-24 sm:py-28">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-white/10 bg-white/8 p-8 text-center shadow-[0_20px_80px_-45px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <p className="text-sm font-semibold tracking-[0.35em] text-[#d4af37] uppercase">
            Something went wrong
          </p>
          <Heading as="h1" size="lg" className="mt-4 text-white">
            We could not load this page
          </Heading>
          <p className="mt-4 text-base leading-7 text-stone-300">
            Please try again. If the issue continues, refresh the page or return
            to the homepage.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              onClick={reset}
              className="bg-[#d4af37] text-stone-950 hover:bg-[#e2bf53]"
            >
              Try again
            </Button>
            <Button
              asChild
              variant="secondary"
              className="border-white/20 bg-white/10 text-white hover:bg-white/20"
            >
              <Link href="/">Go home</Link>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
