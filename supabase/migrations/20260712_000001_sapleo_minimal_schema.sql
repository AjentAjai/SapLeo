create extension if not exists pgcrypto;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text,
  country text,
  "current_role" text,
  experience_years text,
  sap_module text not null,
  career_goal text,
  preferred_contact text,
  status text not null default 'NEW',
  source text not null default 'website'
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  value text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  company text,
  testimonial text not null,
  image_url text,
  display_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  display_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists bookings_created_at_idx on public.bookings (created_at desc);
create index if not exists testimonials_active_display_order_idx on public.testimonials (display_order) where active;
create index if not exists faqs_active_display_order_idx on public.faqs (display_order) where active;

alter table public.bookings enable row level security;
alter table public.site_settings enable row level security;
alter table public.testimonials enable row level security;
alter table public.faqs enable row level security;

revoke all on table public.bookings from anon, authenticated;
revoke all on table public.site_settings from anon, authenticated;
revoke all on table public.testimonials from anon, authenticated;
revoke all on table public.faqs from anon, authenticated;

grant insert on table public.bookings to anon, authenticated;
grant select on table public.site_settings to anon, authenticated;
grant select on table public.testimonials to anon, authenticated;
grant select on table public.faqs to anon, authenticated;
grant all privileges on table public.bookings to service_role;
grant all privileges on table public.site_settings to service_role;
grant all privileges on table public.testimonials to service_role;
grant all privileges on table public.faqs to service_role;

drop policy if exists bookings_insert_only on public.bookings;
drop policy if exists site_settings_public_select on public.site_settings;
drop policy if exists testimonials_public_select on public.testimonials;
drop policy if exists faqs_public_select on public.faqs;

create policy bookings_insert_only
  on public.bookings
  for insert
  to anon, authenticated
  with check (true);

create policy site_settings_public_select
  on public.site_settings
  for select
  to anon, authenticated
  using (key in ('booking_url', 'whatsapp_number', 'contact_email', 'linkedin_url'));

create policy testimonials_public_select
  on public.testimonials
  for select
  to anon, authenticated
  using (active = true);

create policy faqs_public_select
  on public.faqs
  for select
  to anon, authenticated
  using (active = true);

insert into public.site_settings (key, value)
values
  ('booking_url', 'REPLACE_WITH_GOOGLE_CALENDAR_BOOKING_URL'),
  ('whatsapp_number', 'REPLACE_WITH_WHATSAPP_NUMBER'),
  ('contact_email', 'REPLACE_WITH_CONTACT_EMAIL'),
  ('linkedin_url', 'REPLACE_WITH_LINKEDIN_URL')
on conflict (key) do update set value = excluded.value, updated_at = now();

insert into public.testimonials (name, role, company, testimonial, image_url, display_order, active)
select * from (
  values
    ('A. Sharma', 'SAP SD Consultant', null::text, 'The guidance helped me think more like a consultant and speak about my work with much more confidence.', null::text, 1, true),
    ('R. Patel', 'SAP MM Professional', null::text, 'The mentorship felt precise, calm, and useful especially when I was trying to make sense of real project scenarios.', null::text, 2, true)
) as seed(name, role, company, testimonial, image_url, display_order, active)
where not exists (
  select 1 from public.testimonials t
  where t.name = seed.name and t.testimonial = seed.testimonial
);

insert into public.faqs (question, answer, display_order, active)
select * from (
  values
    ('Is this a course or mentorship?', 'This is a premium one-to-one mentorship experience focused on clarity, direction, and professional confidence.', 1, true),
    ('Is the discovery call free?', 'Yes. The initial discovery call is a free 30-minute conversation to understand your goals and fit.', 2, true),
    ('Do you help with USA job market preparation?', 'Yes. We support career positioning, communication, and market awareness for the USA job environment.', 3, true),
    ('Is this one-to-one?', 'Yes. The experience is designed around personal attention and direct guidance rather than mass delivery.', 4, true)
) as seed(question, answer, display_order, active)
where not exists (
  select 1 from public.faqs f
  where f.question = seed.question and f.answer = seed.answer
);
