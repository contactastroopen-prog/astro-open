export const metadata = {
  title: "Refund & Cancellation Policy | Astro Open",
  description:
    "Refund, cancellation and rescheduling policy for Astro Open consultations.",
};

export default function RefundPolicyPage() {
  return (
    <main className="bg-gradient-to-b from-white via-white to-amber-50">
      <section className="mx-auto max-w-5xl px-6 py-20">

        {/* Hero */}

        <div className="max-w-3xl">

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-600">
            LEGAL
          </p>

          <h1 className="mt-4 font-serif text-5xl font-bold text-slate-900">
            Refund & Cancellation Policy
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            At Astro Open, every consultation is personally prepared using your
            birth details before the session begins. This policy explains how
            cancellations, rescheduling and refunds are handled.
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Last Updated: 19 December 2026
          </p>

        </div>

        {/* 1 */}

        <section className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

          <h2 className="text-2xl font-semibold text-slate-900">
            1. Booking Confirmation
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            A consultation is considered confirmed only after successful payment
            and the generation of a valid booking reference by Astro Open.
          </p>

          <p className="mt-5 leading-8 text-slate-600">
            Once your booking is confirmed, preparation for your consultation
            may begin immediately.
          </p>

        </section>

        {/* 2 */}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

          <h2 className="text-2xl font-semibold text-slate-900">
            2. Refund Policy
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            As each consultation involves dedicated preparation, Kundli
            analysis and time reserved exclusively for you, consultation fees
            are generally <strong>non-refundable</strong>.
          </p>

          <p className="mt-5 leading-8 text-slate-600">
            However, if Astro Open is unable to conduct the consultation due to
            unforeseen circumstances on our side, you may choose either:
          </p>

          <ul className="mt-6 space-y-3 text-slate-600">
            <li>• A full refund of the consultation fee.</li>
            <li>• Rescheduling your consultation to another mutually convenient date and time.</li>
          </ul>

        </section>

        {/* 3 */}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

          <h2 className="text-2xl font-semibold text-slate-900">
            3. Rescheduling
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            If you are unable to attend your appointment, please inform us at
            least <strong>24 hours before</strong> the scheduled consultation.
          </p>

          <p className="mt-5 leading-8 text-slate-600">
            We will make every reasonable effort to accommodate your preferred
            alternate date, subject to availability.
          </p>

        </section>

        {/* 4 */}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

          <h2 className="text-2xl font-semibold text-slate-900">
            4. Late Arrival & No Show
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Clients are requested to join the consultation at the agreed time.
          </p>

          <p className="mt-5 leading-8 text-slate-600">
            If you fail to attend the consultation without prior notice, the
            appointment will be treated as completed and no refund will be
            applicable.
          </p>

        </section>

        {/* 5 */}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

          <h2 className="text-2xl font-semibold text-slate-900">
            5. Payment Failures
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            If your payment is deducted but your booking is not confirmed due to
            a technical issue, please contact us immediately.
          </p>

          <p className="mt-5 leading-8 text-slate-600">
            After verification, we will either confirm your booking or process
            the refund through the original payment method.
          </p>

        </section>

        {/* 6 */}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

          <h2 className="text-2xl font-semibold text-slate-900">
            6. Refund Processing
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Where a refund is approved, it will be initiated to the original
            payment method. Depending on your bank or payment provider, the
            amount may take approximately <strong>5–10 business days</strong> to
            reflect in your account.
          </p>

        </section>

        {/* Contact */}

        <div className="mt-16 rounded-3xl border border-yellow-200 bg-yellow-50 p-10">

          <h2 className="text-3xl font-serif font-bold text-slate-900">
            Need Assistance?
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            If you have any questions regarding cancellations, refunds or
            rescheduling, we're happy to help.
          </p>

          <div className="mt-8 space-y-2 text-lg">
            <p>📧 contact@astroopen.in</p>
            <p>📞 +91 8792436633</p>
          </div>

        </div>

      </section>
    </main>
  );
}
