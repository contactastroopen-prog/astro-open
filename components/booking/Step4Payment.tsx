"use client";

import { BookingData } from "./BookingForm";
import { useState } from "react";
import { loadRazorpay } from "@/lib/loadRazorpay";

interface Props {
  data: BookingData;
  back: () => void;
}

export async function startPaypalPayment(data: BookingData) {
  try {
    // Step 1: Create booking
    const bookingResponse = await fetch("/api/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const bookingResult = await bookingResponse.json();

    if (!bookingResponse.ok) {
      alert(bookingResult.error || "Unable to create booking.");
      return;
    }

    console.log("Booking created:", bookingResult);

    // Step 2: Create PayPal order
    const paypalResponse = await fetch("/api/payment/paypal/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        bookingReference: bookingResult.bookingReference,
      }),
    });

    const paypalResult = await paypalResponse.json();

    if (!paypalResult.success) {
      alert(paypalResult.error || "Unable to start PayPal.");
      return;
    }

    // Step 3: Redirect to PayPal
    window.location.href = paypalResult.approvalUrl;
  } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  }
}


export async function startRazorpayPayment(
  data: BookingData,
  setVerifyingPayment: React.Dispatch<React.SetStateAction<boolean>>
) {
  // Paste the ENTIRE existing createBooking() code here
   try {


    console.log("Calling RazorPay");

    const response = await fetch("/api/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) {
      alert(result.error || "Unable to create booking.");
      return;
    }
    console.log(result);
    // We'll replace this with Razorpay next
    //alert(`Booking created: ${result.bookingReference}`);
const orderResponse = await fetch("/api/payment/order", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    bookingReference: result.bookingReference,
  }),
});
const orderResult = await orderResponse.json();
if (!orderResult.success) {
  alert(orderResult.error);
  return;
}
console.log(orderResult);
const loaded = await loadRazorpay();
if (!loaded) {
  alert("Unable to load Razorpay.");
  return;
}
const options = {
  key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  amount: orderResult.order.amount,
  currency: orderResult.order.currency,
  order_id: orderResult.order.id,
  name: "Astro Open",
  description: "Astrology Consultation",
modal: {
  ondismiss: function () {
   alert("Payment was cancelled.");

    console.log("Razorpay popup closed");
    // Later we'll redirect to a Payment Cancelled page
    // or show a Retry Payment button.
  },
},
handler: async function (response: any) {

setVerifyingPayment(true);

  const verifyResponse = await fetch("/api/payment/verify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      bookingReference: result.bookingReference,
      
      razorpay_order_id: response.razorpay_order_id,
      
      razorpay_payment_id: response.razorpay_payment_id,
      
      razorpay_signature: response.razorpay_signature,
    }),
  });
  
  const verifyResult = await verifyResponse.json();
  if (!verifyResult.success) {
    alert(verifyResult.error);
    return;
  };
sessionStorage.setItem(
  "booking",
  JSON.stringify({
    bookingReference: result.bookingReference,
    paymentId: response.razorpay_payment_id,
  })
);


window.location.href =
  `/booking/success?bookingReference=${result.bookingReference}&payment=Razorpay`;



},
  prefill: {
    name: data.fullName,
    email: data.email,
    contact: data.mobile,
  },

  theme: {
    color: "#111827",
  },
};

const razorpay = new (window as any).Razorpay(options);

razorpay.on("payment.failed", function (response: any) {
  console.log(response);

  alert("Payment failed. Please try again.");
});

razorpay.open();
 } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  }
}








export function Step4Payment({
  data,
  back,
}: Props) {

const [paymentMethod, setPaymentMethod] = useState<
  "razorpay" | "paypal"
>("razorpay");

const [loading, setLoading] = useState(false);
const [verifyingPayment, setVerifyingPayment] = useState(false);


async function handlePayment() {
  setLoading(true);

  try {
    if (paymentMethod === "razorpay") {
await startRazorpayPayment(data, setVerifyingPayment);
    } else {
      await startPaypalPayment(data);
    }
  } finally {
    setLoading(false);
  }
}

if (verifyingPayment) {
  return (
    <div className="py-20 text-center">
      <div className="text-5xl mb-6">⏳</div>

      <h2 className="text-2xl font-bold">
        Verifying your payment...
      </h2>

      <p className="mt-4 text-slate-600">
        Please don't close this page.
      </p>
    </div>
  );
} else 
return (





    <div className="space-y-5">

      <div>
        <h2 className="text-xl font-bold">
          Payment
        </h2>

        <p className="text-slate-600">
          Choose your preferred payment method.
        </p>
      </div>


<label
  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
    paymentMethod === "razorpay"
      ? "border-yellow-400 bg-yellow-50"
      : "border-slate-300 hover:bg-slate-50"
  }`}
>
  <input
    type="radio"
    name="payment"
    value="razorpay"
    checked={paymentMethod === "razorpay"}
    onChange={() => setPaymentMethod("razorpay")}
  />

  <div>
    <p className="font-semibold">Razorpay</p>
    <p className="text-sm text-slate-500">
      UPI • Cards • Net Banking • Wallets
    </p>
  </div>
</label>


<label
  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
    paymentMethod === "paypal"
      ? "border-yellow-400 bg-yellow-50"
      : "border-slate-300 hover:bg-slate-50"
  }`}
>
  <input
    type="radio"
    name="payment"
    value="paypal"
    checked={paymentMethod === "paypal"}
    onChange={() => setPaymentMethod("paypal")}
  />

  <div>
    <p className="font-semibold">PayPal</p>
    <p className="text-sm text-slate-500">
      International Cards & PayPal
    </p>
  </div>
</label>















<div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button
          onClick={back}
          className="rounded-full border px-6 py-2.5"
        >
          Back
        </button>


<button
  type="button"
  onClick={handlePayment}
  disabled={loading}
  className="min-w-[220px] rounded-full bg-yellow-400 px-8 py-3 font-semibold transition hover:bg-yellow-500 disabled:cursor-not-allowed disabled:opacity-60"
>
  {loading
    ? "Processing..."
    : paymentMethod === "razorpay"
      ? "Pay with Razorpay"
      : "Pay with PayPal"}
</button>


      </div>

    </div>
  );
}
