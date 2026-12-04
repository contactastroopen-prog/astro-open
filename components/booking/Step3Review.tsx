"use client";

import { CONSULTATIONS } from "@/config/consultations";
import { BookingData } from "./BookingForm";

interface Props {
  data: BookingData;
  back: () => void;
}

export function Step3Review({ data, back }: Props) {
  const consultation = CONSULTATIONS.find(
    (c) => c.id === data.consultationId
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">
          Review Your Details
        </h1>

        <p className="mt-2 text-slate-600">
          Please verify your information before proceeding to payment.
        </p>
      </div>

      <div className="rounded-3xl border p-8 space-y-8">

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

      <div className="flex justify-between">
        <button
          onClick={back}
          className="rounded-full border px-6 py-3"
        >
          Back
        </button>

        <button
          className="rounded-full bg-yellow-400 px-8 py-3 font-semibold hover:bg-yellow-500"
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}
