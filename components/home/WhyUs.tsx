import {
  ShieldCheck,
  UserRound,
  Lock,
  Laptop,
} from "lucide-react";

const features = [
  {
    title: "Trust First",
    description:
      "We believe astrology should empower your decisions, never create fear.",
    icon: ShieldCheck,
  },
  {
    title: "Personalized Guidance",
    description:
      "Every consultation is tailored to your birth chart and life situation.",
    icon: UserRound,
  },
  {
    title: "100% Confidential",
    description:
      "Your conversations and personal information remain completely private.",
    icon: Lock,
  },
  {
    title: "Online & In-Person",
    description:
      "Choose secure online consultations or meet us in person.",
    icon: Laptop,
  },
];

export function WhyUs() {
  return (
    <section className="bg-[#FFFDF7] py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-yellow-500">
            WHY ASTRO OPEN
          </p>

          <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-5xl font-bold text-slate-900">
            We Value Your Trust
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Astrology is a tool for guidance, not fear.
            Every consultation is designed to give you clarity,
            confidence and practical direction.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-3xl border border-slate-200 bg-white p-10 transition-all duration-300 hover:-translate-y-2 hover:border-yellow-300 hover:shadow-2xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-8 w-8 text-yellow-600" />
                </div>

                <h3 className="mb-4 text-2xl font-semibold text-slate-900">
                  {feature.title}
                </h3>

                <p className="leading-8 text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
