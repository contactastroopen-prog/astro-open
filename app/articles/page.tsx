import Link from "next/link";

export default function ArticlesPage() {
  return (
    <main className="min-h-screen bg-[#FFFDF7] flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">

        <p className="text-sm uppercase tracking-[0.35em] text-amber-600 font-semibold">
          Astro Open Journal
        </p>

        <h1 className="mt-4 font-serif text-5xl md:text-6xl font-bold text-slate-900">
          Articles Coming Soon
        </h1>

        <p className="mt-8 text-lg leading-8 text-slate-600">
          We are preparing thoughtful articles on
          <span className="font-semibold text-slate-900">
            {" "}Vedic Astrology, Kundli interpretation, planetary transits,
            remedies, career guidance, relationships
          </span>{" "}
          and practical wisdom to help you make informed life decisions.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2 text-left">

          <div className="rounded-2xl border border-amber-200 bg-white p-6">
            <h3 className="font-semibold text-lg text-slate-900">
              What you'll find
            </h3>

            <ul className="mt-4 space-y-2 text-slate-600">
              <li>• Birth Chart (Kundli) Guides</li>
              <li>• Planetary Transit Insights</li>
              <li>• Career & Finance Astrology</li>
              <li>• Relationship Compatibility</li>
              <li>• Simple Vedic Remedies</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-white p-6">
            <h3 className="font-semibold text-lg text-slate-900">
              Our Promise
            </h3>

            <p className="mt-4 text-slate-600">
              Every article will be based on authentic Vedic Astrology and
              written with the same principles that guide Astro Open —
              thoughtful research, honesty and practical guidance.
            </p>
          </div>

        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">

          <Link
            href="/book"
            className="rounded-full bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 font-semibold transition"
          >
            Book a Consultation
          </Link>

          <Link
            href="/"
            className="rounded-full border border-slate-300 px-8 py-4 font-semibold text-slate-700 hover:bg-slate-100 transition"
          >
            Back to Home
          </Link>

        </div>

      </div>
    </main>
  );
}
