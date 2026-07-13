# Sapleo

Sapleo is a minimal premium SAP mentoring site built with Next.js 16, TypeScript, Tailwind CSS, and Supabase.

## What is included

- A focused marketing homepage
- A booking flow powered by a Next.js server action
- Supabase-backed bookings, testimonials, FAQs, and site settings
- Production metadata, robots, and sitemap helpers

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SITE_URL=
BOOKING_URL=
```

## Supabase setup

1. Add your Supabase project URL and publishable key to `.env.local`.
2. Add the service role key only for server-side usage.
3. Set `SITE_URL` to the production deployment URL for metadata and sitemap generation.
4. Add the Google Calendar appointment schedule URL to `site_settings.booking_url`.
5. Optionally keep `BOOKING_URL` as a server-side fallback.

## Schema

The schema lives in [supabase/migrations/20260712_000001_sapleo_minimal_schema.sql](supabase/migrations/20260712_000001_sapleo_minimal_schema.sql).

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm run format:check
```

## Production notes

- The booking form inserts into Supabase and redirects to the configured booking URL.
- Public access is limited by RLS policies on the exposed tables.
- No dashboard, auth UI, or admin surface is included.
- `SITE_URL` should be configured in Vercel before deployment for correct metadata.
