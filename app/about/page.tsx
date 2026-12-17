import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About Astro Open",
  description:
    "Learn about Astro Open and Avinash's journey in Vedic Astrology.",
};

export default function AboutPage() {
  return (
    <main className="bg-amber-50/40">
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
              About Astro Open
            </p>

            <h1 className="font-serif text-5xl font-bold text-slate-900">
              Trust. Honesty. Care.
            </h1>

            <p className="mt-8 text-lg leading-8 text-slate-700">
              Astrology is not something one simply decides to learn—it is a
              path that chooses us.
            </p>

            <p className="mt-6 leading-8 text-slate-600">
              Avinash has been a dedicated student of Vedic Astrology for over
              three years. His philosophy is simple: live in the present
              moment, help people sincerely, and use astrology as a means of
              bringing clarity and confidence to life's important decisions.
            </p>

            <p className="mt-6 leading-8 text-slate-600">
              His learning has been guided by Bharatiya Vidya Bhavan and
              Eklavya Astrology. Alongside formal study, continuous research
              into Vedic Astrology remains one of his greatest passions.
            </p>

            <p className="mt-6 leading-8 text-slate-600">
              Till date, Avinash has analysed more than <strong>500+
              Kundalis</strong>. His consultations combine both Nadi and
              Parashari systems of Vedic Astrology to provide practical,
              personalized guidance.
            </p>

            <div className="mt-10">
              <Link
                href="/book"
                className="rounded-full bg-yellow-400 px-8 py-4 font-semibold text-slate-900 transition hover:bg-yellow-500"
              >
                Book Your Consultation
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <Image
              src="/images/about/avinash.png"
              alt="Astrologer Avinash"
              width={500}
              height={650}
              className="object-cover
rounded-3xl
shadow-2xl
border
border-yellow-200"
              priority
            />
          </div>
        </div>
      </section>

      <section className="border-y bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-serif text-3xl font-bold text-slate-900">
            Consultation Modes
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border p-6">
              <h3 className="font-semibold text-lg">Google Meet</h3>
              <p className="mt-2 text-slate-600">
                Secure online consultation from anywhere.
              </p>
            </div>

            <div className="rounded-2xl border p-6">
              <h3 className="font-semibold text-lg">Zoom</h3>
              <p className="mt-2 text-slate-600">
                Video consultation with screen sharing if required.
              </p>
            </div>

            <div className="rounded-2xl border p-6">
              <h3 className="font-semibold text-lg">WhatsApp Call</h3>
              <p className="mt-2 text-slate-600">
                Audio consultation for convenience.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-2xl bg-yellow-50 p-8">
            <h3 className="font-serif text-2xl font-semibold text-slate-900">
              Every Consultation Includes
            </h3>

            <ul className="mt-6 space-y-3 text-slate-700">
              <li>✓ Personalized Vedic Astrology Consultation</li>
              <li>✓ Detailed Kundli Analysis</li>
              <li>✓ Practical Guidance & Remedies</li>
              <li>✓ Digital Kundli Report</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
