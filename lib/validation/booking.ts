import { z } from "zod";

export const Step1Schema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters.")
    .max(80)
    .regex(
      /^[A-Za-z\s'-]+$/,
      "Name can only contain letters, spaces, apostrophes and hyphens."
    ),

  gender: z.enum(["Male", "Female", "Other"]),

  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number."),

  email: z
    .string()
    .email("Enter a valid email."),
});

export const Step2Schema = z.object({
  birthDate: z.string().min(1, "Birth date is required."),

  birthTime: z.string().regex(
    /^(0?[1-9]|1[0-2]):([0-5][0-9])\s?(AM|PM)$/i,
    "Enter a valid time."
  ),

  birthCity: z.string().min(2),

  birthState: z.string().min(2),

  birthCountry: z.string().min(2),

  birthPlace: z.string().min(2),
});

export const Step3Schema = z.object({
  question: z
    .string()
    .trim()
    .min(20, "Please provide a little more detail."),

  serviceConsent: z.literal(true, {
    errorMap: () => ({
      message: "Please accept the Terms.",
    }),
  }),

  marketingConsent: z.boolean(),
});
