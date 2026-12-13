import { PaymentProvider } from "./types";

export async function startPayment(
  provider: PaymentProvider,
  bookingId: string
) {
  const response = await fetch("/api/payments/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      provider,
      bookingId,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to start payment.");
  }

  return response.json();
}
