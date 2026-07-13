import "server-only";

import { cache } from "react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Database } from "@/types/supabase";

export type SiteSettings = {
  booking_url: string;
  whatsapp_number: string;
  contact_email: string;
  linkedin_url: string;
};

export type PublicTestimonial = Omit<
  Database["public"]["Tables"]["testimonials"]["Row"],
  "created_at"
>;
export type PublicFaq = Omit<
  Database["public"]["Tables"]["faqs"]["Row"],
  "created_at"
>;

const emptySiteSettings: SiteSettings = {
  booking_url: "",
  whatsapp_number: "",
  contact_email: "",
  linkedin_url: "",
};

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("key, value");

  if (error) {
    console.error("Failed to load site settings", error);
    return emptySiteSettings;
  }

  const settings: SiteSettings = { ...emptySiteSettings };

  for (const row of data ?? []) {
    if (row.key in settings) {
      settings[row.key as keyof SiteSettings] = row.value ?? "";
    }
  }

  return settings;
});

export const getTestimonials = cache(async (): Promise<PublicTestimonial[]> => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("testimonials")
    .select(
      "id, name, role, company, testimonial, image_url, display_order, active",
    )
    .eq("active", true)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("Failed to load testimonials", error);
    return [];
  }

  return data ?? [];
});

export const getFaqs = cache(async (): Promise<PublicFaq[]> => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("faqs")
    .select("id, question, answer, display_order, active")
    .eq("active", true)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("Failed to load faqs", error);
    return [];
  }

  return data ?? [];
});
