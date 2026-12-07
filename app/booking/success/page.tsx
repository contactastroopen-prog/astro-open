"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface BookingData {
  bookingReference: string;
  paymentId: string;
}

export default function SuccessPage() {
  const [booking, setBooking] = useState<BookingData | null>(null);

  useEffect(() => {
    const data = sessionStorage.getItem("booking");

    if (data) {
      setBooking(JSON.parse(data));
    }
  }, []);

  return (
    <main className="min-h-screen bg-[#FFFDF7] flex items-center justify-center px-6">
      <div className="max-w-xl w-full rounded-2xl bg-white shadow-lg p-10">

        <div className="text-center text-6xl mb-6">
          ✅
        </div>

        <h1 className="text-3xl font-bold text-center">
          Payment Successful
        </h1>

        <p className="text-center mt-3 text-gray-600">
          Thank you for booking your consultation with Astro Open.
        </p>

        {booking && (
          <div className="mt-8 space-y-4 rounded-xl bg-gray-50 p-6">

            <div>
              <p className="font-semibold">
                Booking Reference
              </p>

              <p>{booking.bookingReference}</p>
            </div>

            <div>
              <p className="font-semibold">
                Payment ID
              </p>

              <p>{booking.paymentId}</p>
            </div>

          </div>
        )}

        <p className="mt-8 text-center text-sm text-gray-500">
          We'll contact you within 24 hours to schedule your consultation.
        </p>

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="rounded-xl bg-black px-6 py-3 text-white"
          >
            Return Home
          </Link>
        </div>

      </div>
    </main>
  );
}
