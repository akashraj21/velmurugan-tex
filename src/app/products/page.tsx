"use client";

import { AnimatePresence } from "framer-motion";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function ProductsPage() {
  return (
    <div className="pt-24 md:pt-32">
      <section className="mx-auto max-w-7xl px-6 py-12 text-center">
        <Reveal>
          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">Our Products</h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Cotton garments manufactured for men, kids, and women — in bulk,
            wholesale, and export quantities.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} delay={i * 0.04} />
            ))}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
