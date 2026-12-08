export type PaymentProvider =
  | "razorpay"
  | "paypal";

export interface CreatePaymentRequest {
  bookingId: string;
  amount: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  provider: PaymentProvider;
}

export interface PaymentResult {
  success: boolean;

  provider: PaymentProvider;

  orderId: string;

  approvalUrl?: string;

  data?: unknown;
}
