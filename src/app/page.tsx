"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { products, categories } from "@/data/products";

const stats = [
  { label: "Years Experience", value: "7+" },
  { label: "Team Strength", value: "11-25" },
  { label: "Product Lines", value: "21+" },
  { label: "GST Verified", value: "100%" },
];

const categoryTiles = [
  {
    name: "Men's Wear",
    image: "/images/men-full-hand-tshirt.png",
    desc: "T-shirts, polos, drop shoulder & oversized fits",
  },
  {
    name: "Kids' Wear",
    image: "/images/kids-blue-set.png",
    desc: "Co-ord sets, printed tees, pajama sets",
  },
  {
    name: "Women's Wear",
    image: "/images/ladies-lounge-pant.png",
    desc: "Printed cotton lounge pants",
  },
];

const whyUs = [
  {
    title: "GST Verified Manufacturer",
    desc: "Registered proprietorship (33GWMPS8198R1ZZ) with a 7-year track record.",
    icon: (
      <path
        d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Bulk & Export Ready",
    desc: "Production capacity for wholesale and export orders, consistent quality control.",
    icon: (
      <path
        d="M21 7.5 12 3 3 7.5m18 0-9 4.5m9-4.5v9L12 21m0-9L3 7.5m9 4.5v9m-9-9v9l9 4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Tiruppur Knitwear Hub",
    desc: "Based in India's largest knitwear manufacturing cluster, strong supply chain.",
    icon: (
      <path
        d="M3 21V9l9-6 9 6v12M9 21v-6h6v6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
];

const oneEach = categories
  .map((cat) => products.find((p) => p.category === cat && p.image))
  .filter((p): p is (typeof products)[number] => Boolean(p));
const rest = products.filter((p) => p.image && !oneEach.includes(p));
const highlights = [...oneEach, ...rest].slice(0, 6);

export default function Home() {
  return (
    <div>
      {/* Hero — full-bleed split */}
      <section className="relative bg-slate-900 text-white">
        <div className="grid md:min-h-[88vh] md:grid-cols-2">
          <motion.div
            className="flex flex-col justify-center px-6 py-20 sm:px-10 md:px-16 lg:px-20 lg:py-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block w-fit rounded-full bg-orange-500/15 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-orange-400">
              Tiruppur, Tamil Nadu
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              We Manufacture
              <br />
              <span className="text-orange-500">What You Wear.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300">
              Vel Murugan Tex manufactures men&apos;s, kids&apos;, and women&apos;s
              cotton garments for bulk, wholesale, and export — built on 7+
              years of craftsmanship in Tiruppur&apos;s knitwear hub.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {["Men's Wear", "Kids' Wear", "Women's Wear"].map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-200"
                >
                  {label}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="rounded-full bg-orange-500 px-7 py-3 text-sm font-semibold text-slate-950 transition-transform hover:scale-105"
              >
                View Products
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-orange-400 hover:text-orange-400"
              >
                Request a Quote
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="relative h-[45vh] bg-white md:h-full"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/images/kids-grey-sport-set.png"
              alt="Vel Murugan Tex cotton garment"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-6 md:p-10"
            />
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-slate-900 to-transparent md:inset-y-0 md:left-0 md:top-auto md:h-full md:w-24 md:bg-gradient-to-r" />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-100">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06} className="text-center">
              <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
              <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Shop by category */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Shop by Category</h2>
          <p className="mt-4 text-slate-600">
            Browse our full manufacturing range by category.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {categoryTiles.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 0.1}>
              <Link
                href="/products"
                className="group relative block overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 90vw, 360px"
                    className="object-contain p-8 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="border-t border-slate-200 bg-white p-5">
                  <h3 className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-orange-600">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">{cat.desc}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Product highlights */}
      <section className="border-t border-slate-100 bg-slate-50/60 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              What We Manufacture
            </h2>
            <p className="mt-4 text-slate-600">
              From everyday men&apos;s tees to kidswear and oversized fits — cotton
              quality, built for bulk production.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-6">
            {highlights.map((product, i) => (
              <Reveal key={product.id} delay={i * 0.05}>
                <Link href="/products" className="group block">
                  <div className="relative aspect-square overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors group-hover:border-orange-300">
                    <Image
                      src={product.image as string}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 40vw, 180px"
                      className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-center text-xs font-medium text-slate-500">
                    {product.category}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center">
            <Link
              href="/products"
              className="inline-block rounded-full bg-slate-900 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
            >
              See Full Catalog
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Why Choose Us</h2>
          </Reveal>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {whyUs.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08} className="text-center md:text-left">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-600 md:mx-0">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                    {item.icon}
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <Reveal className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-slate-900 px-8 py-12 text-center text-white md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Ready to place a bulk order?</h2>
            <p className="mt-2 text-slate-300">
              Reach out for pricing, MOQs, and sample requests.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-full bg-orange-500 px-8 py-3 text-sm font-semibold text-slate-950 transition-transform hover:scale-105"
          >
            Contact Us
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
