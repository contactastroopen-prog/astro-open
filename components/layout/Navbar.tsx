"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const isBookingPage = pathname.startsWith("/book");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/articles", label: "Articles" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const navLink = (
    href: string,
    label: string,
    mobile = false
  ) => (
    <Link
      key={href}
      href={href}
      onClick={() => setMobileOpen(false)}
      className={`${
        mobile
          ? "block rounded-xl px-4 py-3 text-lg"
          : "font-medium transition-colors duration-300"
      } ${
        pathname === href
          ? "text-yellow-600 font-semibold"
          : "text-slate-700 hover:text-yellow-500"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <img
            src="/logo.png"
            alt="Astro Open"
            className="h-12 w-12 rounded-full object-cover"
          />

          <div>
            <h1 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-slate-900 sm:text-2xl">
              Astro Open
            </h1>

            <p className="hidden text-xs tracking-wide text-slate-500 sm:block">
              Trust • Honesty • Care
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => navLink(item.href, item.label))}
        </nav>

        {/* Desktop CTA */}
        {!isBookingPage && (
          <div className="hidden lg:block">
            <Link href="/book">
              <Button className="rounded-full bg-yellow-400 px-6 py-5 text-slate-900 hover:bg-yellow-500">
                Book Consultation
              </Button>
            </Link>
          </div>
        )}

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-slate-700 lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white shadow-lg lg:hidden">
          <div className="space-y-2 px-6 py-6">
            {navItems.map((item) =>
              navLink(item.href, item.label, true)
            )}

            {!isBookingPage && (
              <div className="pt-4">
                <Link
                  href="/book"
                  onClick={() => setMobileOpen(false)}
                >
                  <Button className="w-full rounded-full bg-yellow-400 py-6 text-slate-900 hover:bg-yellow-500">
                    Book Your Consultation
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
