"use server";

import "server-only";

import { redirect } from "next/navigation";
import { getSiteSettings } from "@/lib/supabase/content";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { bookingSchema } from "@/lib/validations/booking";

export type BookingActionState = {
  error: string | null;
};

export async function submitBooking(
  _prevState: BookingActionState,
  formData: FormData,
): Promise<BookingActionState> {
  try {
    const values = Object.fromEntries(formData.entries());
    const parsed = bookingSchema.safeParse({
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      phone: values.phone,
      country: values.country,
      currentRole: values.currentRole,
      experienceYears: values.experienceYears,
      sapModule: values.sapModule,
      careerGoal: values.careerGoal,
    });

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return {
        error:
          firstIssue?.message ??
          "Please review your information and try again.",
      };
    }

    const client = createServerSupabaseClient();
    const { error: insertError } = await client.from("bookings").insert({
      first_name: parsed.data.firstName,
      last_name: parsed.data.lastName,
      email: parsed.data.email,
      phone: parsed.data.phone ?? null,
      country: parsed.data.country ?? null,
      current_role: parsed.data.currentRole ?? null,
      experience_years: parsed.data.experienceYears ?? null,
      sap_module: parsed.data.sapModule,
      career_goal: parsed.data.careerGoal ?? null,
      preferred_contact: null,
      status: "NEW",
      source: "website",
    });

    if (insertError) {
      console.error("Booking insert failed", insertError);
      return {
        error:
          "We could not save your request right now. Please try again in a moment.",
      };
    }
  } catch (error) {
    console.error("Booking submission failed", error);
    return {
      error:
        "We could not complete your request. Please try again in a moment.",
    };
  }

  const settings = await getSiteSettings();
  const bookingUrl = settings.booking_url || process.env.BOOKING_URL;

  if (!bookingUrl) {
    return {
      error:
        "Booking redirect is not configured yet. Please add the Google Calendar URL to site_settings.booking_url.",
    };
  }

  redirect(bookingUrl as never);
}
