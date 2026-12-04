export interface BookingFormData {
  consultationId: string;

  fullName: string;
  gender: "Male" | "Female" | "Other" | "";

  mobile: string;
  email: string;

  birthDate: string;
  birthTime: string;

  birthCity: string;
  birthState: string;
  birthCountry: string;

  consultationMode: "Online" | "In Person";

  question: string;

  serviceConsent: boolean;
  marketingConsent: boolean;
}
