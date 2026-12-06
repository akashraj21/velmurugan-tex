"use client";

import { FormEvent, useState } from "react";
import Reveal from "@/components/Reveal";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const phone = form.get("phone");
    const message = form.get("message");
    const body = `Name: ${name}%0APhone: ${phone}%0AMessage: ${message}`;
    window.location.href = `mailto:?subject=Website Enquiry - Vel Murugan Tex&body=${body}`;
    setSent(true);
  }

  return (
    <div className="pt-24 md:pt-32">
      <section className="mx-auto max-w-7xl px-6 py-12 text-center">
        <Reveal>
          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">Get in Touch</h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            Have a bulk order, sample request, or pricing question? Reach out
            and we&apos;ll respond promptly.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 md:grid-cols-2">
        <Reveal className="divide-y divide-slate-100 rounded-2xl border border-slate-200">
          <div className="p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-orange-600">Owner</h3>
            <div className="mt-2 space-y-2">
              <div>
                <span className="text-sm text-slate-500">Sivan</span>
                <div>
                  <a href="tel:+919043898729" className="text-lg font-medium text-slate-900 hover:text-orange-600">+91 90438 98729</a>
                </div>
              </div>
              <div>
                <span className="text-sm text-slate-500">Raja</span>
                <div className="flex flex-wrap gap-3">
                  <a href="tel:+919600779937" className="text-lg font-medium text-slate-900 hover:text-orange-600">+91 96007 79937</a>
                  <span className="text-slate-300">·</span>
                  <a href="tel:+918098497733" className="text-lg font-medium text-slate-900 hover:text-orange-600">+91 80984 97733</a>
                </div>
              </div>
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-orange-600">Handler</h3>
            <div className="mt-2">
              <span className="text-sm text-slate-500">Akash</span>
              <div>
                <a href="tel:+919655936437" className="text-lg font-medium text-slate-900 hover:text-orange-600">+91 96559 36437</a>
              </div>
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-orange-600">WhatsApp</h3>
            <a
              href="https://wa.me/919600779937"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-green-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700"
            >
              Chat on WhatsApp
            </a>
          </div>
          <div className="p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-orange-600">Location</h3>
            <p className="mt-2 text-slate-700">Tiruppur, Tamil Nadu, India</p>
          </div>
          <div className="p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-orange-600">GST Registration</h3>
            <p className="mt-2 text-slate-700">33GWMPS8198R1ZZ</p>
          </div>
          <div className="p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-orange-600">Business Type</h3>
            <p className="mt-2 text-slate-700">Manufacturer · 11-25 Employees</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-slate-200 p-8">
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                required
                className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="phone">Phone / Email</label>
              <input
                id="phone"
                name="phone"
                required
                className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                placeholder="How can we reach you?"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                placeholder="Tell us about your order requirements"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
            >
              Send Enquiry
            </button>
            {sent && (
              <p className="text-center text-sm text-orange-600">
                Opening your email app to send this enquiry...
              </p>
            )}
          </form>
        </Reveal>
      </section>
    </div>
  );
}
