import LenisProvider from "@/components/LenisProvider";
import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://spiritgym.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Spirit Gym | Transform Your Spirit & Sculpt Your Body",
    template: "%s | Spirit Gym",
  },
  description:
    "Spirit Gym in Ambernath offers gym and gym + cardio memberships, elite coaching, and high-energy training. Visit Old Gaon East or call +91 74472 27113.",
  keywords: [
    "Spirit Gym",
    "Fitness Center",
    "Personal Training",
    "Gym Membership",
    "Gym Ambernath",
    "Cardio Gym",
    "Strength Training",
    "Ambernath Gym",
  ],
  authors: [{ name: "Spirit Gym" }],
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon-16x16.png",
    apple: "/favicon-32x32.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Spirit Gym",
    title: "Spirit Gym | Transform Your Spirit & Sculpt Your Body",
    description:
      "Gym and Gym + Cardio plans in Ambernath, Maharashtra. Train with Spirit Gym on Hanuman Mandir Road.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Spirit Gym training floor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spirit Gym | Transform Your Spirit & Sculpt Your Body",
    description:
      "State-of-the-art equipment, elite trainers, and high-energy classes.",
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["ExerciseGym", "LocalBusiness", "HealthClub"],
  name: "Spirit Gym",
  description:
    "Spirit Gym in Ambernath offers Gym and Gym + Cardio memberships with male and female coaches. Open Monday to Saturday, 6 AM to 11 PM.",
  url: siteUrl,
  telephone: "+91-7447227113",
  image:
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Shop No. 02 & 03, Opp. DSP Bungalow, Hanuman Mandir Road, Old Gaon East",
    addressLocality: "Ambernath",
    addressRegion: "Maharashtra",
    postalCode: "421501",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.2104,
    longitude: 73.1859,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "06:00",
      closes: "23:00",
    },
  ],
  priceRange: "₹₹",
  sameAs: [
    "https://wa.me/917447227113",
    "https://instagram.com",
    "https://youtube.com",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans text-spirit-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
