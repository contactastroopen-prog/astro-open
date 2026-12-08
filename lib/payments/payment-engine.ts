import {
  CreatePaymentRequest,
  PaymentResult,
} from "./types";

export interface PaymentProviderAdapter {
  createOrder(
    request: CreatePaymentRequest
  ): Promise<PaymentResult>;
}
