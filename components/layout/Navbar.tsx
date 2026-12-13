"use client";


import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";


export function Navbar() {
const pathname = usePathname();

const isBookingPage = pathname.startsWith("/book");


  return (
<header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-full">
  <img
    src="/logo.png"
    alt="Astro Open"
    className="cursor-pointer"
  />


 </div>

          <div>
            <h1 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-slate-900">
              Astro Open
            </h1>

            <p className="text-xs text-slate-500">
              We Value Your Trust.
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="font-medium text-slate-700 transition-colors duration-300 hover:text-yellow-500"
          >
            Home
          </Link>

          <Link
            href="/#services"
            className="font-medium text-slate-700 transition-colors duration-300 hover:text-yellow-500"
          >
            Services
          </Link>

          <Link
            href="/articles"
            className="font-medium text-slate-700 transition-colors duration-300 hover:text-yellow-500"
          >
            Articles
          </Link>

          <Link
            href="/about"
            className="font-medium text-slate-700 transition-colors duration-300 hover:text-yellow-500"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="font-medium text-slate-700 transition-colors duration-300 hover:text-yellow-500"
          >
            Contact
          </Link>
        </nav>

        {/* CTA */}
<Link href="/book">
{!isBookingPage && (
  <Button
    className="rounded-full bg-yellow-400 px-6 py-5 text-slate-900 hover:bg-yellow-500"
  >
    Book Your Consultation
  </Button>
)}
</Link>

      </div>
    </header>
  );
}
