import { z } from "zod";

export const bookingSchema = z.object({
  consultationId: z.string().min(1),

  fullName: z.string().min(3, "Please enter your full name."),

  gender: z.enum(["Male", "Female", "Other"]),

  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid mobile number."),

  email: z
    .string()
    .email("Enter a valid email.")
    .optional()
    .or(z.literal("")),

  birthDate: z.string(),

  birthTime: z.string(),

  birthCity: z.string().min(2),

  birthState: z.string().min(2),

  birthCountry: z.string().min(2),

  consultationMode: z.enum([
    "Online",
    "In Person",
  ]),

  question: z
    .string()
    .min(20, "Please describe your concern."),

  serviceConsent: z.literal(true),

  marketingConsent: z.boolean(),
});

export type BookingFormData =
  z.infer<typeof bookingSchema>;
