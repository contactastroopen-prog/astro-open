export interface Booking {
  consultationId: string;

  fullName: string;

  gender: string;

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
