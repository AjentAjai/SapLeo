import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { routes } from "@/lib/constants/routes";
import { hero } from "@/lib/data/hero";
import Link from "next/link";

export function HeroSection() {
  return (
    <Section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(212,175,55,0.18),_transparent_40%),linear-gradient(135deg,_#060606_0%,_#101010_55%,_#171717_100%)] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,_rgba(255,255,255,0.15),_transparent_12%)]" />
      <Container className="relative grid gap-16 py-24 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:py-32">
        <div className="space-y-8">
          <Badge
            variant="outline"
            className="border-white/20 bg-white/10 text-white backdrop-blur"
          >
            {hero.eyebrow}
          </Badge>
          <Heading as="h1" size="xl" className="max-w-3xl text-white">
            {hero.title}
          </Heading>
          <p className="max-w-2xl text-lg leading-8 text-stone-300 sm:text-xl">
            {hero.subtitle}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              className="bg-[#d4af37] text-stone-950 hover:bg-[#e2bf53]"
            >
              <Link href={routes.book}>{hero.primaryCta}</Link>
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {hero.trustBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-sm text-stone-200 backdrop-blur"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="relative rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-[0_30px_90px_-35px_rgba(0,0,0,0.7)] backdrop-blur-xl">
          <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top_right,_rgba(212,175,55,0.28),_transparent_35%)]" />
          <div className="relative space-y-5">
            <div className="rounded-[1.5rem] border border-white/15 bg-stone-950/80 p-6">
              <p className="text-xs tracking-[0.3em] text-stone-400 uppercase">
                Consulting mindset
              </p>
              <div className="mt-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xl font-semibold text-white">Dileep</p>
                  <p className="text-sm text-stone-400">
                    SAP Mentor - Functional Guidance
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/20 text-lg font-semibold text-[#d4af37]">
                  L
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[1.25rem] border border-white/10 bg-white/10 p-4 transition-transform duration-300 hover:-translate-y-1">
                <p className="text-sm font-medium text-white">
                  Career Direction
                </p>
                <p className="mt-2 text-sm leading-6 text-stone-300">
                  Calm guidance for real SAP career decisions.
                </p>
              </div>
              <div className="rounded-[1.25rem] border border-white/10 bg-white/10 p-4 transition-transform duration-300 hover:-translate-y-1">
                <p className="text-sm font-medium text-white">
                  Project Clarity
                </p>
                <p className="mt-2 text-sm leading-6 text-stone-300">
                  Practical insight for interviews and consulting readiness.
                </p>
              </div>
            </div>

            <div className="rounded-[1.25rem] border border-[#d4af37]/20 bg-[#d4af37]/10 p-4 transition-transform duration-300 hover:-translate-y-1">
              <p className="text-sm font-medium text-[#f2d27b]">
                Leadership signal
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-200">
                A premium mentorship experience built around confidence,
                clarity, and ownership.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
