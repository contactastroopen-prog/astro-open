import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { WhyUs } from "@/components/home/WhyUs";
import { Testimonials } from "@/components/home/Testimonials";
import HeroCarousel from "@/components/home/HeroCarousel";

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <Services />
      <WhyUs />
      <Testimonials />
    </>
  );
}
