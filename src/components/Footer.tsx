import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <Image src="/images/logo.png" alt="Vel Murugan Tex" width={32} height={32} className="rounded" />
            <span className="text-lg font-semibold text-white">Vel Murugan Tex</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            Garment manufacturer based in Tiruppur, Tamil Nadu. Men&apos;s, kids&apos;,
            and oversized cotton wear, made for bulk and export orders.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-200">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/" className="hover:text-orange-500">Home</Link></li>
            <li><Link href="/products" className="hover:text-orange-500">Products</Link></li>
            <li><Link href="/about" className="hover:text-orange-500">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-orange-500">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-200">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>Tiruppur, Tamil Nadu, India</li>
            <li><a href="tel:+919043898729" className="hover:text-orange-500">+91 90438 98729</a></li>
            <li><a href="tel:+919600779937" className="hover:text-orange-500">+91 96007 79937</a></li>
            <li><a href="tel:+918098497733" className="hover:text-orange-500">+91 80984 97733</a></li>
            <li>GST: 33GWMPS8198R1ZZ</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 px-6 py-5 text-center text-xs text-slate-500">
        © 2026 Vel Murugan Tex. All rights reserved.
      </div>
    </footer>
  );
}
