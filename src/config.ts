// ============================================================
// IRONFIT GYM — Single Page demo (repo 1 of 4)
// Figma design: IronFit Gym, SCO 18, Sector 7 Market, Karnal.
// All business data below is the Figma spec — do not invent.
// ============================================================

export const config = {
  businessName: "IronFit Gym",
  shortName: "IRONFIT",
  tagline: "Karnal's premium gym & fitness studio",
  heroTitle: "STRONGER EVERY DAY.",
  heroSub:
    "Train with purpose. Push past your limits. Find your strength at Karnal's premium gym and fitness studio.",
  rating: 4.8,
  reviewsCount: 300, // members (Figma: "300+ members")
  siteUrl: "https://gym-demo-single-page.vercel.app",
  phoneDisplay: "+91 98765 43210",
  phoneTel: "+919876543210",
  whatsappNumber: "919876543210",
  email: "ironfit.karnal@gmail.com",
  instagramHandle: "@ironfit.karnal",
  instagramUrl: "https://www.instagram.com/ironfit.karnal",
  address: "SCO 18, Sector 7 Market, Karnal, Haryana 132001",
  addressShort: "SCO 18, Sector 7 Market, Karnal",
  mapQuery: "SCO 18, Sector 7 Market, Karnal, Haryana 132001",
  mapUrl:
    "https://maps.google.com/maps?q=SCO%2018%2C%20Sector%207%20Market%2C%20Karnal%2C%20Haryana%20132001",
  hours: [
    { days: "Monday – Saturday", time: "5:30 AM – 10:00 PM" },
    { days: "Sunday", time: "7:00 AM – 1:00 PM" },
  ],
  heroImage: "/images/hero.webp",
} as const;

export function waLink(message: string) {
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
