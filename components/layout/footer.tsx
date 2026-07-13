import { Container } from "@/components/ui/container";
import { getSiteSettings } from "@/lib/supabase/content";

export async function Footer() {
  const settings = await getSiteSettings();

  return (
    <footer className="border-t border-white/10 bg-[#0b0b0b]">
      <Container className="flex flex-col gap-4 py-8 text-sm text-stone-400 sm:flex-row sm:items-center sm:justify-between">
        <p>(c) 2026 Sapleo.</p>
        <div className="flex flex-wrap gap-4">
          {settings.contact_email ? (
            <a
              href={`mailto:${settings.contact_email}`}
              className="transition-colors hover:text-white"
            >
              {settings.contact_email}
            </a>
          ) : null}
          {settings.linkedin_url ? (
            <a
              href={settings.linkedin_url}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              LinkedIn
            </a>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
