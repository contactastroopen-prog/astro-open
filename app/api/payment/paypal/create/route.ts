import { NextRequest, NextResponse } from "next/server";
import { ordersController } from "@/lib/payments/providers/paypal";

import {
  CheckoutPaymentIntent,
  OrderApplicationContextLandingPage,
  OrderApplicationContextUserAction,
} from "@paypal/paypal-server-sdk";



export async function POST(req: NextRequest) {
  try {
  /*  const response = await ordersController.createOrder({
      body: {
	intent: CheckoutPaymentIntent.Capture,
        purchaseUnits: [
          {
            amount: {
              currencyCode: "USD",
              value: "1.00",
            },
          },
        ],
      },

      prefer: "return=minimal",
    });

*/

const { bookingReference } = await req.json();

const origin = new URL(req.url).origin;

const response = await ordersController.createOrder({
  body: {
    intent: CheckoutPaymentIntent.Capture,
    purchaseUnits: [
      {
    
    referenceId: bookingReference,
    amount: {
          currencyCode: "USD",
          value: "1.00",
        },
      },
    ],

    applicationContext: {
      brandName: "Astro Open",
      landingPage: OrderApplicationContextLandingPage.Login,
      userAction: OrderApplicationContextUserAction.PayNow,
returnUrl: `${origin}/api/payment/paypal/capture`,
cancelUrl: `${origin}/book`, 
     //returnUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/payment/paypal/capture`,
      //cancelUrl: `${process.env.NEXT_PUBLIC_APP_URL}/payment/cancelled`,
    },
  },
});



const approveLink = response.result.links?.find(
  (link) => link.rel === "approve"
);


return NextResponse.json({
  success: true,
  orderId: response.result.id,
  approvalUrl: approveLink?.href,
});


  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }


}


