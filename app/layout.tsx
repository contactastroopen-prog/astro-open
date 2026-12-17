import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Script from "next/script";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer"; // later when you create it


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://astroopen.in"),

  title: {
    default: "Astro Open | Trusted Vedic Astrology Consultations",
    template: "%s | Astro Open",
  },

  description:
    "Receive authentic Vedic Astrology guidance from Avinash through personalized consultations, detailed Kundli analysis and practical life insights rooted in Trust, Honesty and Care.",

  keywords: [
    "Marriage",
    "Vedic Astrology",
    "Astrologer",
    "Online Astrology Consultation",
    "Kundli Reading",
    "Birth Chart",
    "Horoscope",
    "Nadi Astrology",
    "Parashari Astrology",
    "Astro Open",
    "Avinash Astrologer",
  ],

  authors: [
    {
      name: "Astro Open",
    },
  ],

  creator: "Astro Open",

  publisher: "Astro Open",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Astro Open | Trusted Vedic Astrology Consultations",

    description:
      "Receive authentic Vedic Astrology guidance through personalized consultations and detailed Kundli analysis.",

    url: "https://astroopen.in",

    siteName: "Astro Open",

    locale: "en_IN",

    type: "website",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Astro Open",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Astro Open",

    description:
      "Authentic Vedic Astrology Consultations.",

    images: ["/og-image.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};












export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">

<body
  className={`${inter.variable} ${playfair.variable} antialiased`}
>
  <Navbar />

  {children}

  <Footer />
</body>





    </html>
  );
}
