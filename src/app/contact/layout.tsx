import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Vel Murugan Tex for bulk orders, pricing, and sample requests. Tiruppur, Tamil Nadu based garment manufacturer. Call, WhatsApp, or send an enquiry.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
