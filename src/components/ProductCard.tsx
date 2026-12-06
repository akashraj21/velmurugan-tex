"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProductImage from "@/components/ProductImage";
import ColorSwatches from "@/components/ColorSwatches";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
  delay?: number;
};

export default function ProductCard({ product, delay = 0 }: ProductCardProps) {
  const [selected, setSelected] = useState(0);
  const activeImage = product.colors?.[selected]?.image ?? product.image;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-orange-300"
    >
      <div className="relative aspect-square bg-slate-50">
        <ProductImage
          src={activeImage}
          alt={product.name}
          sizes="(max-width: 768px) 90vw, 360px"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-orange-600">
            {product.category}
          </span>
          {product.price && (
            <span className="text-sm font-semibold text-slate-900">{product.price}</span>
          )}
        </div>
        <h3 className="mt-1 text-lg font-semibold text-slate-900">{product.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.description}</p>
        {product.colors && (
          <ColorSwatches colors={product.colors} selected={selected} onSelect={setSelected} />
        )}
      </div>
    </motion.div>
  );
}
