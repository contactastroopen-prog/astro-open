import Link from "next/link";

export const metadata = {
  title: "Contact | Astro Open",
  description: "Get in touch with Astro Open.",
};

export default function ContactPage() {
  return (
    <main className="bg-gradient-to-b from-white to-amber-50">
      <section className="mx-auto max-w-5xl px-6 py-20">

        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-600">
            Contact Us
          </p>

          <h1 className="mt-4 font-serif text-5xl font-bold text-slate-900">
            We'd Love to Hear From You
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Whether you're looking for guidance or have a question about a
            consultation, we're here to help.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          <div className="rounded-3xl border bg-white p-8 shadow-sm">
            <div className="text-4xl">📧</div>

            <h2 className="mt-5 text-xl font-semibold">
              Email
            </h2>

            <p className="mt-4 text-slate-600">
              <a
                href="mailto:contact@astroopen.in"
                className="hover:text-yellow-600"
              >
                contact@astroopen.in
              </a>
            </p>
          </div>

          <div className="rounded-3xl border bg-white p-8 shadow-sm">
            <div className="text-4xl">📞</div>

            <h2 className="mt-5 text-xl font-semibold">
              Customer Care
            </h2>

            <p className="mt-4 text-slate-600">
              <a
                href="tel:+918792436633"
                className="hover:text-yellow-600"
              >
                +91 8792436633
              </a>
            </p>
          </div>

          <div className="rounded-3xl border bg-white p-8 shadow-sm">
            <div className="text-4xl">▶</div>

            <h2 className="mt-5 text-xl font-semibold">
              YouTube
            </h2>

            <p className="mt-4">
              <a
                href="https://www.youtube.com/@astroopen"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-yellow-600"
              >
                @astroopen
              </a>
            </p>
          </div>

        </div>

        <div className="mt-20 rounded-3xl bg-yellow-50 p-10 text-center">

          <h2 className="font-serif text-3xl font-bold text-slate-900">
            Ready to Begin?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-600">
            Book a personalized Vedic Astrology consultation and receive
            practical guidance with a detailed Kundli analysis.
          </p>

          <Link
            href="/book"
            className="mt-8 inline-block rounded-full bg-yellow-400 px-8 py-4 font-semibold text-slate-900 transition hover:bg-yellow-500"
          >
            Book Your Consultation
          </Link>

        </div>

      </section>
    </main>
  );
}
