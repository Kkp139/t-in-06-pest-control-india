import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShieldPest | Cockroach, Termite & Bed Bug Control | Mumbai, Bangalore, Hyderabad",
  description:
    "Certified pest control for homes & offices. Child & pet safe chemicals. Government licensed. Annual contracts available. ₹999 onwards.",
  keywords:
    "pest control Mumbai, cockroach treatment Bangalore, termite control Hyderabad, bed bug treatment near me, annual pest contract, professional pest control",
  other: {
    "geo.region": "IN-MH",
    "geo.placename": "Mumbai",
  },
  openGraph: {
    title: "ShieldPest | Certified Pest Control Services",
    description:
      "Certified pest control for homes & offices across Mumbai, Bangalore & Hyderabad. Child & pet safe chemicals.",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
