import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Mexico",
    role: "General Consultation",
    quote:
"Many thanks for everything, I’m really grateful. Thanks for being a light on my path, Thank you for existing in this beautiful Universe. 🌟  May you be very happy today, tomorrow & always.”Millions of blessings!! 🪷✨"  


},
  {
    name: "Bangalore",
    role: "Relationship Consultation",
    quote:
      "You have a calming way, just talking to you has taken my worry away. Thank you",
  },
  {
    name: "Jamshedpur",
    role: "Career Guidance",
    quote:
      "Your predication about my job scenario was absolutely right, with timeline. Thank you for your help",
  },
];

export function Testimonials() {
  return (
    <section className="bg-slate-50 py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-yellow-500">
            CLIENT EXPERIENCES
          </p>

          <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-5xl font-bold text-slate-900">
            Building Trust, One Consultation at a Time
          </h2>

          <p className="mt-6 text-lg text-slate-600">
            We are just getting started. As our community grows, this is where
            real client experiences will be shared.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.quote}
              className="rounded-3xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-6 flex gap-1 text-yellow-500">
                <Star className="h-5 w-5 fill-yellow-400" />
                <Star className="h-5 w-5 fill-yellow-400" />
                <Star className="h-5 w-5 fill-yellow-400" />
                <Star className="h-5 w-5 fill-yellow-400" />
                <Star className="h-5 w-5 fill-yellow-400" />
              </div>

              <p className="leading-8 text-slate-600">
                "{item.quote}"
              </p>

              <div className="mt-8">
                <h4 className="font-semibold text-slate-900">
                  {item.name}
                </h4>

                <p className="text-sm text-slate-500">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
