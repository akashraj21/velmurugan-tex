import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://vel-murugan-tex-web.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vel Murugan Tex | Garment Manufacturer in Tiruppur, Tamil Nadu",
    template: "%s | Vel Murugan Tex",
  },
  description:
    "Vel Murugan Tex is a GST-verified cotton garment manufacturer in Tiruppur, Tamil Nadu, specializing in men's, kids', and women's t-shirts, polos, and co-ord sets for bulk, wholesale, and export orders.",
  keywords: [
    "Tiruppur garments",
    "Tiruppur garment manufacturer",
    "t-shirt manufacturer Tiruppur",
    "cotton garment manufacturer Tamil Nadu",
    "bulk t-shirt manufacturer India",
    "wholesale t-shirt supplier Tiruppur",
    "kids wear manufacturer Tiruppur",
    "export garment manufacturer India",
  ],
  authors: [{ name: "Vel Murugan Tex" }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Vel Murugan Tex",
    title: "Vel Murugan Tex | Garment Manufacturer in Tiruppur, Tamil Nadu",
    description:
      "GST-verified cotton garment manufacturer in Tiruppur. Men's, kids', and women's wear for bulk, wholesale, and export orders.",
    images: [{ url: "/images/kids-grey-sport-set.png", width: 1402, height: 1122, alt: "Vel Murugan Tex garments" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vel Murugan Tex | Garment Manufacturer in Tiruppur, Tamil Nadu",
    description:
      "GST-verified cotton garment manufacturer in Tiruppur. Men's, kids', and women's wear for bulk, wholesale, and export orders.",
    images: ["/images/kids-grey-sport-set.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "Vel Murugan Tex",
  description:
    "GST-verified cotton garment manufacturer in Tiruppur, Tamil Nadu, specializing in men's, kids', and women's wear for bulk, wholesale, and export orders.",
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  image: `${siteUrl}/images/kids-grey-sport-set.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tiruppur",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  telephone: ["+91 9600779937", "+91 9043898729"],
  areaServed: "IN",
  priceRange: "₹₹",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
