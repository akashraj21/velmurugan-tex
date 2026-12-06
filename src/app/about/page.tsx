import Image from "next/image";
import Reveal from "@/components/Reveal";

const timeline = [
  { year: "2017", title: "GST Registered", desc: "Vel Murugan Tex formally registered in Tiruppur." },
  { year: "2018-2023", title: "Capacity Growth", desc: "Scaled production team to 11-25 skilled workers." },
  { year: "2024", title: "IndiaMART Presence", desc: "Expanded reach to wholesale buyers across India." },
  { year: "Today", title: "Export-Ready", desc: "Serving bulk, wholesale, and export orders in cotton garments." },
];

export default function AboutPage() {
  return (
    <div className="pt-24 md:pt-32">
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <span className="inline-block rounded-full bg-orange-50 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-orange-600">
              Our Story
            </span>
            <h1 className="mt-5 text-4xl font-bold text-slate-900 sm:text-5xl">
              About Vel Murugan Tex
            </h1>
            <p className="mt-6 leading-relaxed text-slate-600">
              Vel Murugan Tex is a proprietorship-run garment manufacturer based
              in Tiruppur, Tamil Nadu — India&apos;s largest knitwear manufacturing
              cluster. For over 7 years, we have specialized in cotton apparel
              for men, kids, and women, built for bulk wholesale and export
              orders.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Our team of 11-25 skilled workers handles everything from yarn
              and thread sourcing to knitting, stitching, and finishing —
              keeping quality consistent across every order size.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <div className="text-2xl font-bold text-slate-900">33GWMPS8198R1ZZ</div>
                <div className="text-sm text-slate-500">GST Registration</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">Tiruppur, TN</div>
                <div className="text-sm text-slate-500">Manufacturing Base</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <Image src="/images/men-tshirts.png" alt="Men's cotton t-shirts" fill sizes="240px" className="object-contain p-6" />
            </div>
            <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <Image src="/images/cotton-kids-wear-1.png" alt="Cotton kids wear" fill sizes="240px" className="object-contain p-6" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-slate-100 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal className="text-center">
            <h2 className="text-3xl font-bold text-slate-900">Our Journey</h2>
          </Reveal>

          <div className="mt-12 space-y-8">
            {timeline.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.08}>
                <div className="flex gap-6 border-l-2 border-orange-500 py-1 pl-6">
                  <div className="shrink-0 text-sm font-bold text-orange-600">{item.year}</div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
