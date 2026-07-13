import { z } from "zod";

const optionalText = z.preprocess((value) => {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}, z.string().min(1).optional());

export const bookingSchema = z.object({
  firstName: z.string().trim().min(2, "First name is required"),
  lastName: z.string().trim().min(2, "Last name is required"),
  email: z.string().trim().email("Please enter a valid email address"),
  sapModule: z.string().trim().min(2, "SAP module is required"),
  phone: optionalText,
  country: optionalText,
  currentRole: optionalText,
  experienceYears: optionalText,
  careerGoal: optionalText,
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
