import Link from "next/link";

interface SuccessPageProps {
  searchParams: Promise<{
    bookingReference?: string;
    payment?: string;
  }>;
}

export default async function BookingSuccessPage({
  searchParams,
}: SuccessPageProps) {
  const params = await searchParams;

  const bookingReference =
    params.bookingReference ?? "Not Available";

  const paymentMethod =
    params.payment?.toUpperCase() ?? "SUCCESSFUL";

  return (
    <main className="min-h-screen bg-[#FFFDF7] px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">

        <div className="mb-8 flex justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-5xl">
            ✅
          </div>
        </div>

        <h1 className="text-center text-3xl font-bold text-slate-900">
          Booking Confirmed!
        </h1>

        <p className="mt-4 text-center text-slate-600">
          Thank you for choosing <strong>Astro Open</strong>.
          <br />
          Your payment has been received successfully.
        </p>

        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <div className="flex justify-between">
            <span className="text-slate-500">
              Booking Reference
            </span>

            <span className="font-bold text-slate-900">
              {bookingReference}
            </span>
          </div>

          <div className="mt-4 flex justify-between">
            <span className="text-slate-500">
              Payment Status
            </span>

            <span className="font-semibold text-green-600">
              {paymentMethod}
            </span>
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-slate-50 p-6">
          <h2 className="mb-4 text-lg font-semibold">
            What happens next?
          </h2>

          <ul className="space-y-3 text-slate-700">
            <li>✅ Our team will review your booking.</li>

            <li>
              ✅ We'll contact you within <strong>1 hour</strong> to
              schedule your consultation.
            </li>

            <li>
              ✅ Please keep your phone and email accessible.
            </li>
          </ul>
        </div>

        <div className="mt-10">
          <Link
            href="/"
            className="block rounded-full bg-yellow-400 py-3 text-center font-semibold transition hover:bg-yellow-500"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
