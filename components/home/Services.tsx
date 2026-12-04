import { Briefcase, Heart, Coins, Sparkles } from "lucide-react";

const services = [
  {
    title: "Career Guidance",
    description:
      "Gain clarity on career choices, job changes and professional growth.",
    icon: Briefcase,
  },
  {
    title: "Relationship Guidance",
    description:
      "Understand compatibility, marriage and relationships through Vedic astrology.",
    icon: Heart,
  },
  {
    title: "Finance & Business",
    description:
      "Navigate investments, business decisions and financial opportunities.",
    icon: Coins,
  },
  {
    title: "Life Consultation",
    description:
      "Personalized guidance for important life decisions and future planning.",
    icon: Sparkles,
  },
];

export function Services() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-yellow-500">
            OUR SERVICES
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            Guidance for Every Stage of Life
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Every consultation is personalized, confidential and focused on
            helping you make informed decisions with confidence.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="rounded-3xl border border-slate-200 p-8 transition-all hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-yellow-100">
                  <Icon className="h-7 w-7 text-yellow-600" />
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {service.title}
                </h3>

                <p className="leading-7 text-slate-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
