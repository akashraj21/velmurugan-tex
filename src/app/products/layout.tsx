import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Browse Vel Murugan Tex's full catalog: men's t-shirts, polos, drop shoulder tees, oversized fits, kids' co-ord sets, and women's cotton wear — manufactured in Tiruppur for bulk and export orders.",
  alternates: { canonical: "/products" },
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
