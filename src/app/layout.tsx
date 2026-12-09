import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import { config } from "@/config";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: "IronFit Gym | Gym in Karnal — Strength, Cardio, Yoga, Zumba & Personal Training",
  description:
    "IronFit Gym, Karnal's premium gym and fitness studio — memberships from ₹1,499/month, 6 expert coaches, group classes, BMI calculator and free trial. Rated 4.8 stars (300+ members). Book on WhatsApp.",
  keywords: [
    "IronFit Gym",
    "gym in Karnal",
    "gym Karnal",
    "strength training Karnal",
    "cardio Karnal",
    "personal training Karnal",
    "yoga Karnal",
    "zumba Karnal",
    "gym membership Karnal",
    "Sector 7 gym",
  ],
  authors: [{ name: "IronFit Gym" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: config.siteUrl,
    siteName: "IronFit Gym",
    title: "IronFit Gym | Karnal's Premium Gym — Stronger Every Day.",
    description:
      "Train with purpose. Push past your limits. Rated 4.8 stars (300+ members). Book a free trial on WhatsApp.",
    images: [{ url: "/images/hero.webp", width: 1280, height: 853, alt: "IronFit Gym — Karnal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IronFit Gym | Karnal's Premium Gym",
    description: "Stronger every day. Rated 4.8 stars. Book a free trial on WhatsApp.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  name: "IronFit Gym",
  description:
    "Gym in Karnal — strength training, cardio, yoga, Zumba, CrossFit and personal training.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "SCO 18, Sector 7 Market",
    addressLocality: "Karnal",
    addressRegion: "Haryana",
    postalCode: "132001",
    addressCountry: "IN",
  },
  telephone: config.phoneTel,
  email: config.email,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: config.rating,
    reviewCount: config.reviewsCount,
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "05:30", closes: "22:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "07:00", closes: "13:00" },
  ],
  sameAs: [config.instagramUrl],
  url: config.siteUrl,
  priceRange: "₹₹",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${anton.variable} ${inter.variable}`}>
      <body className="pb-16 md:pb-0">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyBar />
      </body>
    </html>
  );
}
