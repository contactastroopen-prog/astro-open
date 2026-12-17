import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-gradient-to-b from-white to-amber-50">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-3">

          {/* Brand */}
          <div>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-slate-900">
              Astro Open
            </h2>

            <p className="mt-5 text-lg font-medium text-yellow-700">
              Ancient Wisdom for Modern Life
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              Helping individuals make confident life decisions through
              authentic Vedic Astrology rooted in
            </p>

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.25em] text-yellow-700">
              Trust • Honesty • Care
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-2xl font-semibold text-slate-900">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4 text-slate-600">

              <li>
                <Link href="/" className="hover:text-yellow-600">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/about" className="hover:text-yellow-600">
                  About Us
                </Link>
              </li>

              <li>
                <Link href="/articles" className="hover:text-yellow-600">
                  Articles
                </Link>
              </li>

              <li>
                <Link href="/contact" className="hover:text-yellow-600">
                  Contact
                </Link>
              </li>

              <li>
                <Link href="/book" className="hover:text-yellow-600">
                  Book Consultation
                </Link>
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div>

            <h3 className="font-serif text-2xl font-semibold text-slate-900">
              Contact
            </h3>

            <div className="mt-6 space-y-5">

              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Email
                </p>

                <a
                  href="mailto:contact@astroopen.in"
                  className="text-slate-700 hover:text-yellow-600"
                >
                  contact@astroopen.in
                </a>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Customer Care
                </p>

                <a
                  href="tel:+918792436633"
                  className="text-slate-700 hover:text-yellow-600"
                >
                  +91 8792436633
                </a>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  YouTube
                </p>

                <a
                  href="https://www.youtube.com/@astroopen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 hover:text-yellow-600"
                >
                  youtube.com/@astroopen
                </a>
              </div>

            </div>
          </div>

        </div>

        <div className="mt-14 border-t border-slate-200 pt-8">

          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row">

            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} Astro Open. All Rights Reserved.
            </p>

            <div className="flex flex-wrap justify-center gap-6 text-sm">

              <Link
                href="/privacy-policy"
                className="text-slate-600 hover:text-yellow-600"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms-n-conditions"
                className="text-slate-600 hover:text-yellow-600"
              >
                Terms & Conditions
              </Link>

              <Link
                href="/refund-policy"
                className="text-slate-600 hover:text-yellow-600"
              >
                Refund Policy
              </Link>

            </div>

          </div>

          <p className="mt-6 text-center text-xs leading-6 text-slate-500">
            Astrology consultations are intended for guidance and
            self-reflection. They should not be considered a substitute for
            professional medical, legal, financial or psychological advice.
            Final decisions always remain the responsibility of the individual.
          </p>

        </div>

      </div>
    </footer>
  );
}
