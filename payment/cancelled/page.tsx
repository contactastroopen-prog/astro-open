export default function PaymentCancelledPage() {
  return (
    <main className="mx-auto max-w-2xl py-24 text-center">
      <h1 className="text-4xl font-bold">Payment Cancelled</h1>

      <p className="mt-4 text-gray-600">
        Your booking has not been charged.
      </p>

      <a
        href="/book"
        className="mt-8 inline-block rounded-full bg-yellow-400 px-8 py-3 font-semibold"
      >
        Try Again
      </a>
    </main>
  );
}
