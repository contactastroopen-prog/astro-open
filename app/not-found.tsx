import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-gradient-to-b from-white to-amber-50 px-6">
      <div className="max-w-2xl text-center">

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-600">
          404 Error
        </p>

        <h1 className="mt-4 font-serif text-5xl font-bold text-slate-900 md:text-6xl">
          Page Not Found
        </h1>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          The page you're looking for doesn't exist or may have been moved.
          Let's help you find your way back.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="rounded-full bg-yellow-400 px-8 py-4 font-semibold text-slate-900 transition hover:bg-yellow-500"
          >
            Go to Home
          </Link>

          <Link
            href="/book"
            className="rounded-full border border-slate-300 bg-white px-8 py-4 font-semibold text-slate-900 transition hover:border-yellow-500 hover:text-yellow-600"
          >
            Book Consultation
          </Link>
        </div>

        <div className="mt-14 rounded-2xl border border-yellow-200 bg-white p-6 shadow-sm">
          <p className="font-medium text-slate-700">
            Need assistance?
          </p>

          <p className="mt-3 text-slate-600">
            📧 contact@astroopen.in
          </p>

          <p className="text-slate-600">
            📞 +91 8792436633
          </p>
        </div>

      </div>
    </main>
  );
}
