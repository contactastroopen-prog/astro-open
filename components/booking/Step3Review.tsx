"use client";

import { CONSULTATIONS } from "@/config/consultations";
import { BookingData } from "./BookingForm";
import { loadRazorpay } from "@/lib/loadRazorpay";
import { useState } from "react";

interface Props {
  data: BookingData;
  back: () => void;
  next: () => void;
}

export function Step3Review({ data, back, next }: Props) {
  const consultation = CONSULTATIONS.find(
    (c) => c.id === data.consultationId
  );


async function createBooking() {
  try {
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

window.location.href = "/booking/success";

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



  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-4xl font-bold">
          Review Your Details
        </h1>

        <p className="mt-2 text-slate-600">
          Please verify your information before proceeding to payment.
        </p>
      </div>

      <div className="rounded-3xl border p-8 space-y-5">

        <section>
          <h2 className="mb-3 text-xl font-semibold">
            Consultation
          </h2>

          <div className="grid gap-2 text-slate-700">
            <p><strong>Type:</strong> {consultation?.name}</p>
            <p><strong>Fee:</strong> ₹{consultation?.price}</p>
            <p><strong>Mode:</strong> {data.consultationMode}</p>
          </div>
        </section>

        <hr />

        <section>
          <h2 className="mb-3 text-xl font-semibold">
            Personal Information
          </h2>

          <div className="grid gap-2 md:grid-cols-2">
            <p><strong>Name:</strong> {data.fullName}</p>
            <p><strong>Gender:</strong> {data.gender}</p>
            <p><strong>Mobile:</strong> {data.mobile}</p>
            <p><strong>Email:</strong> {data.email || "-"}</p>
          </div>
        </section>

        <hr />

        <section>
          <h2 className="mb-3 text-xl font-semibold">
            Birth Details
          </h2>

          <div className="grid gap-2 md:grid-cols-2">
            <p><strong>Date:</strong> {data.birthDate}</p>
            <p><strong>Time:</strong> {data.birthTime}</p>
<p>
  <strong>Birth Place:</strong> {data.birthPlace}
</p>
          </div>
        </section>

        <hr />

        <section>
          <h2 className="mb-3 text-xl font-semibold">
            Guidance Requested
          </h2>

          <p className="whitespace-pre-wrap rounded-xl bg-slate-50 p-4">
            {data.question}
          </p>
        </section>

      </div>

      <div className="rounded-2xl border border-yellow-300 bg-yellow-50 p-6">
        <h3 className="font-semibold">
          Please Confirm
        </h3>

        <p className="mt-2 text-sm text-slate-700">
          After clicking <strong>Proceed to Payment</strong>,
          your booking request will be saved and you'll be redirected
          to our secure payment gateway.
        </p>
      </div>

<div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">      
  <button
          onClick={back}
          className="rounded-full border px-6 py-2.5"
        >
          Back
        </button>

        <button
          type="button"
          className="rounded-full bg-yellow-400 px-8 py-2.5 font-semibold hover:bg-yellow-500"
          onClick={next}        
>
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}
