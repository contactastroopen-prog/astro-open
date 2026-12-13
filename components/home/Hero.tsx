import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";


export function Hero() {
  return (
    <section className="bg-gradient-to-b from-[#FFFDF7] via-white to-[#FFFDF7]">
      <div className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-between gap-16 px-6 py-32 md:flex-row">
        {/* Left Side */}
        <div className="max-w-2xl">
          <p className="mb-4 font-semibold uppercase tracking-[0.3em] text-yellow-500">
            Trusted Vedic Astrology Consultations
          </p>

          <h1 className="mb-8 font-[family-name:var(--font-playfair)] text-5xl font-bold leading-tight text-slate-900 md:text-7xl">
            Discover Clarity
            <br />
            Through Ancient Wisdom
          </h1>

          <p className="mb-10 max-w-xl text-xl leading-9 text-slate-600">
            Personalized Vedic astrology consultations to help you navigate
            career, relationships, finances and life's biggest decisions with
            confidence and clarity.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
<Link href="/book">          
  <Button className="rounded-full bg-yellow-400 px-8 py-6 text-lg text-slate-900 hover:bg-yellow-500">
              Book Your Consultation
            </Button>
</Link>
            <Button
              variant="outline"
              className="rounded-full px-8 py-6 text-lg"
            >
              Read Articles
            </Button>
          </div>

          <div className="mt-12 grid gap-4 text-sm text-slate-600 sm:grid-cols-3">
            <div>✅ Confidential</div>
            <div>✅ Online & In-Person</div>
            <div>✅ Personalized Guidance</div>
          </div>
        </div>

        {/* Right Side */}
        <div className="relative h-[450px] w-[450px]">
          <Image
            src="/logo.png"
            alt="Astro Open"
            fill
            priority
            className="object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
