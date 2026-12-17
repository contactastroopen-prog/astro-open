"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    desktop: "/images/hero/desktop/hero1.png",
    mobile: "/images/hero/mobile/hero1.png",
    title: "Ancient Wisdom\nModern Guidance",
    subtitle:
      "Personalized Vedic astrology consultations rooted in trust, honesty and clarity.",
  },
  {
    desktop: "/images/hero/desktop/hero2.png",
    mobile: "/images/hero/mobile/hero2.png",
    title: "Your Kundali\nYour Blueprint",
    subtitle:
      "Gain deep insights into career, marriage, finance and life's purpose.",
  },
  {
    desktop: "/images/hero/desktop/hero3.png",
    mobile: "/images/hero/mobile/hero3.png",
    title: "Find Answers\nWith Confidence",
    subtitle:
      "Traditional Vedic wisdom explained in a practical, modern way.",
  },
  {
    desktop: "/images/hero/desktop/hero4.png",
    mobile: "/images/hero/mobile/hero4.png",
    title: "Navigate Life\nWith Clarity",
    subtitle:
      "Authentic guidance to help you make better decisions with confidence.",
  },
];


/*
const slides = [
  {
    image: "/hero1.png",
    title: "Ancient Wisdom\nfor Modern Life",
    subtitle:
      "Receive authentic Vedic Astrology guidance rooted in Trust, Honesty and Care.",
  },
  {
    image: "/hero2.png",
    title: "Discover Your\nTrue Path",
    subtitle:
      "Personalized Kundli analysis to bring clarity in career, relationships, health and life decisions.",
  },
  {
    image: "/hero3.png",
    title: "Guidance with\nCompassion",
    subtitle:
      "Every consultation is thoughtfully prepared to provide practical insights and meaningful direction.",
  },
  {
    image: "/hero4.png",
    title: "Your Journey\nBegins Here",
    subtitle:
      "Book a one-on-one consultation and receive a detailed Kundli report with personalized guidance.",
  },
];
*/

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

const [isMobile, setIsMobile] = useState(false);

useEffect(() => {
  const handleResize = () => {
    setIsMobile(window.innerWidth < 768);
  };

  handleResize();

  window.addEventListener("resize", handleResize);

  return () => window.removeEventListener("resize", handleResize);
}, []);





  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[85vh] md:h-screen">

      {/* Background Slides */}

      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            current === index ? "opacity-100" : "opacity-0"
          }`}
        >
<Image
  src={isMobile ? slide.mobile : slide.desktop}
  alt="Astrology"
  fill
  priority={index === 0}
  className={`object-cover transition-transform duration-[7000ms] ease-linear ${
    current === index ? "scale-110" : "scale-100"
  }`}
/>
          {/* Overlay */}

          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20" />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,215,120,0.12),transparent_45%)]" />
        </div>
      ))}

      {/* Content */}

      <div className="relative z-20 flex h-full items-center">

        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">

          <div className="max-w-2xl animate-fadeIn">

            <p className="mb-5 font-semibold uppercase tracking-[0.45em] text-yellow-400">
              TRUST • HONESTY • CARE
            </p>


<h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold leading-tight text-white drop-shadow-2xl">
  Ancient Wisdom
  <br />
  for Modern Life
</h1>





<p className="mt-8 text-base md:text-xl leading-8 text-gray-200 drop-shadow-lg">

Receive authentic Vedic Astrology guidance rooted in
Trust, Honesty and Care.

<br />

Every consultation includes a detailed Kundli analysis,
personalized insights and practical guidance for life's
important decisions.

       </p>

            <div className="mt-10 flex flex-col flex flex-col sm:flex-row gap-4 sm:flex-row">

              <Link
                href="/book"
                className="rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 px-8 py-4 text-center text-lg font-semibold text-black shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-yellow-400/40"
              >
                Book Your Consultation
              </Link>

              <Link
                href="/about"
                className="rounded-full border border-white px-8 py-4 text-center text-lg text-white transition-all duration-300 hover:bg-white hover:text-black"
              >
                About Us
              </Link>

            </div>

          </div>

        </div>

      </div>

      {/* Navigation Dots */}

      <div className="absolute bottom-10 left-1/2 z-30 flex -translate-x-1/2 gap-3">

        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              current === index
                ? "w-10 bg-gradient-to-r from-yellow-300 to-amber-500"
                : "w-3 bg-white/40"
            }`}
          />
        ))}

      </div>

      {/* Scroll Indicator */}

      <div className="absolute bottom-10 left-10 z-30 hidden text-white md:block">

        <div className="animate-bounce">

          <svg
            width="24"
            height="40"
            viewBox="0 0 24 40"
            fill="none"
          >
            <rect
              x="1"
              y="1"
              width="22"
              height="38"
              rx="11"
              stroke="white"
            />

            <circle
              cx="12"
              cy="10"
              r="3"
              fill="white"
            />
          </svg>

        </div>

        <p className="mt-2 text-xs tracking-[0.4em]">
          SCROLL
        </p>

      </div>

    </section>
  );
}
