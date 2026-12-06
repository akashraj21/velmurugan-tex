import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Vel Murugan Tex is a GST-verified garment manufacturer based in Tiruppur, Tamil Nadu — India's largest knitwear manufacturing cluster. 7+ years specializing in cotton apparel for bulk wholesale and export.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
