import { z } from "zod";

export const bookingSchema = z.object({
  consultationId: z.string().min(1, "Please select a consultation."),

  fullName: z.string().min(3, "Please enter your full name."),

  gender: z.enum(["Male", "Female", "Other"], {
    error: "Please select your gender.",
  }),

  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit mobile number."),

  email: z
    .string()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),

  birthDate: z.string().min(1, "Birth date is required."),

  birthTime: z.string().min(1, "Birth time is required."),

  birthCity: z.string().min(2, "City is required."),

  birthState: z.string().min(2, "State is required."),

  birthCountry: z.string().min(2, "Country is required."),

  consultationMode: z.enum(["Online", "In Person"], {
    error: "Please select a consultation mode.",
  }),

  question: z
    .string()
    .min(20, "Please describe your concern in at least 20 characters.")
    .max(1000),

  serviceConsent: z.literal(true, {
    error: "You must agree before proceeding.",
  }),

  marketingConsent: z.boolean(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
