import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { routes } from "@/lib/constants/routes";
import { siteConfig } from "@/lib/config/site";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[rgba(6,6,6,0.8)] backdrop-blur-xl">
      <Container className="flex items-center justify-between py-4">
        <Link
          href={routes.home}
          className="text-lg font-semibold tracking-[0.24em] text-[#f7f2ea] uppercase"
        >
          {siteConfig.brandName}
        </Link>
        <Button
          asChild
          size="sm"
          variant="secondary"
          className="border-white/15 bg-white/10 text-white hover:bg-white/15"
        >
          <Link href={routes.book}>Book call</Link>
        </Button>
      </Container>
    </header>
  );
}
