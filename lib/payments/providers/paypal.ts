import {
  CreatePaymentRequest,
  PaymentResult,
} from "../types";

import { PaymentProviderAdapter }
from "../payment-engine";

export class PaypalProvider
implements PaymentProviderAdapter {

  async createOrder(
    request: CreatePaymentRequest
  ): Promise<PaymentResult> {

    throw new Error(
      "Not implemented yet."
    );

  }

}
