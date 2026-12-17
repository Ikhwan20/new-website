import React from "react";
import Link from "next/link";
import Image from "next/image";
import { COMPANY_INFO } from "@/lib/company";
import { PRODUCTS } from "@/lib/products";
import { QuickContactStrip } from "@/components/quick-contact-strip";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";

const TRACK_RECORD = [
  {
    ref: "REF-01 [Sample]",
    location: "Perai Industrial Estate, Penang",
    scope:
      "500 kVA Standby Generator Acoustic Enclosure & Intake Weather Louvres",
    outcome: "[~28 dB(A)] @ 1 m",
  },
  {
    ref: "REF-02 [Sample]",
    location: "Batu Kawan Industrial Park, Penang",
    scope: "Perforated Steel Acoustic Wall Panels (50mm) for Compressor Bay",
    outcome: "NRC [0.90]",
  },
  {
    ref: "REF-03 [Sample]",
    location: "Kulim Hi-Tech Park, Kedah",
    scope:
      "Suspended Dual-Face Acoustic Ceiling Baffle Array for High-Bay Floor",
    outcome: "Class 0 Core",
  },
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. Full-Bleed Background Image Hero */}
      <section className="relative overflow-hidden bg-[#0e3a40] text-white">
        <Image
          src="/images/hero-workshop.jpg"
          alt="Industrial manufacturing hall with perforated steel acoustic wall panels"
          fill
          priority
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0e3a40]/85 lg:bg-[linear-gradient(90deg,rgba(14,58,64,0.94)_0%,rgba(14,58,64,0.80)_50%,rgba(14,58,64,0.38)_100%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="py-10 sm:py-16 lg:py-24 max-w-2xl">
            <div className="animate-hero-1 border-l-4 border-[#5eead4] pl-4">
              <p className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#5eead4]">
                Butterworth, Pulau Pinang &bull; SSM {COMPANY_INFO.ssmNumber}
              </p>
              <h1 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
                {COMPANY_INFO.name}: Acoustic Systems &amp; Industrial Fabrication
              </h1>
            </div>

            <p className="animate-hero-2 mt-4 sm:mt-5 text-sm sm:text-base leading-relaxed text-zinc-100">
              An engineering-driven manufacturer in Butterworth, Penang
              delivering practical noise control systems, custom steel
              fabrications, and mechanical solutions for industrial plants,
              M&amp;E contractors, and commercial facilities across Malaysia.
            </p>

            <div className="animate-hero-3 mt-6 sm:mt-8 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
              <Link
                href="/products?category=acoustic"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-[2px] bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white hover:bg-[#115e59] active:scale-[0.98] transition-all duration-150"
              >
                <span>Acoustic Products</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/products?category=fabrication"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-[2px] border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-[#0e3a40] hover:bg-zinc-100 active:scale-[0.98] transition-all duration-150"
              >
                <span>Industrial Fabrication</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-teal-100">
              <Link
                href="/rfq"
                className="font-semibold text-[#5eead4] hover:underline"
              >
                Need a tender quote? Submit RFQ &rarr;
              </Link>
              <Link
                href="/capabilities"
                className="text-zinc-200 hover:text-white hover:underline"
              >
                Company Profile &amp; Capabilities
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Profile & Core Divisions */}
      <section className="border-b border-zinc-200 bg-[#f5f6f7]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Company Profile Overview */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                Company Profile
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-zinc-900">
                Practical Engineering Built for Industrial Reliability
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                {COMPANY_INFO.name} (SSM: {COMPANY_INFO.ssmNumber}) is a
                Butterworth-based engineering company specializing in industrial
                noise control, custom sheet metal fabrication, mechanical
                housings, and site-ready acoustic integration.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                We work directly with factory engineers, M&amp;E consultants,
                and project contractors—combining acoustic sizing with in-house
                steel fabrication to deliver durable, specification-compliant
                systems.
              </p>
              <div className="mt-6">
                <Link
                  href="/capabilities"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0e3a40] hover:text-[#0f766e] hover:underline"
                >
                  <span>Read Full Profile &amp; Capabilities</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Two Open White Division Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="flex flex-col justify-between rounded-[2px] border border-zinc-200 bg-white p-6">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0f766e]">
                    Division 01
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-zinc-900">
                    Acoustic Products
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    Perforated galvanized steel wall panels, weatherproof
                    intake/exhaust louvres, and suspended ceiling baffles.
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-zinc-600">
                    <li className="flex items-center gap-2">
                      <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#0f766e]" />
                      <span>NRC up to [0.90] (ASTM C423)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#0f766e]" />
                      <span>BS 476 Class 0 fire-rated core</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6">
                  <Link
                    href="/products?category=acoustic"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#0f766e] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#115e59] active:scale-[0.98] transition-all duration-150"
                  >
                    <span>Explore Acoustic Products</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-[2px] border border-zinc-200 bg-white p-6">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0f766e]">
                    Division 02
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-zinc-900">
                    Industrial Fabrication
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    Custom acoustic generator canopies, compressor housings,
                    duct silencers, and CNC sheet metal work.
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-zinc-600">
                    <li className="flex items-center gap-2">
                      <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#0f766e]" />
                      <span>Mild steel, GI, Aluminium &amp; SS</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#0f766e]" />
                      <span>CAD shop drawings &amp; powder coat</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6">
                  <Link
                    href="/products?category=fabrication"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-[#0e3a40] bg-white px-4 py-2.5 text-xs font-semibold text-[#0e3a40] hover:bg-zinc-50 active:scale-[0.98] transition-all duration-150"
                  >
                    <span>Explore Fabrication Line</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Systems — Open Minimal 2-Column Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-zinc-200 pb-5">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0f766e]">
              Product Catalogue
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-3xl">
              Featured Acoustic &amp; Fabrication Systems
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0e3a40] hover:text-[#0f766e] hover:underline"
          >
            <span>Browse Full Catalogue</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {PRODUCTS.map((product) => (
            <article
              key={product.slug}
              className="flex flex-col justify-between rounded-[2px] border border-zinc-200 bg-white overflow-hidden sm:flex-row"
            >
              {/* Clean Edge-to-Edge Photo */}
              <Link
                href={`/products/${product.slug}`}
                className="group block overflow-hidden shrink-0 bg-[#f5f6f7] sm:w-52 md:w-56"
              >
                <Image
                  src={product.images[0].src}
                  alt={product.images[0].alt}
                  width={640}
                  height={480}
                  className="h-48 w-full object-cover sm:h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </Link>

              {/* Minimal Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <p className="font-mono text-[11px] font-medium text-zinc-500 tabular-nums">
                    {product.sku} &bull; {product.categoryLabel}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold leading-snug text-zinc-900">
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:text-[#0f766e] hover:underline"
                    >
                      {product.name}
                    </Link>
                  </h3>

                  <dl className="mt-4 divide-y divide-zinc-100 text-xs">
                    {product.keySpecs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex justify-between gap-2 py-2"
                      >
                        <dt className="text-zinc-500">{spec.label}</dt>
                        <dd className="font-mono font-semibold text-zinc-900 text-right tabular-nums">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 pt-2">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0e3a40] hover:text-[#0f766e] hover:underline"
                  >
                    <span>View Specs &amp; PDF</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/rfq?product=${encodeURIComponent(
                      product.name
                    )}&sku=${encodeURIComponent(product.sku)}`}
                    className="rounded-[2px] bg-[#0f766e] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115e59] active:scale-[0.98] transition-all duration-150"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Representative Project Track Record (Clean Borderless Rows) */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-zinc-200 pb-5">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                Project Track Record
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-[-0.02em] text-zinc-900">
                Representative Acoustic &amp; Fabrication Scopes
              </h2>
            </div>
            <Link
              href="/capabilities"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0e3a40] hover:text-[#0f766e] hover:underline"
            >
              <span>View Capabilities &amp; Workflow</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Stacked Open Rows (<640px) */}
          <div className="divide-y divide-zinc-200 sm:hidden">
            {TRACK_RECORD.map((row) => (
              <div key={row.ref} className="py-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-zinc-500">
                    {row.ref}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#0e3a40] tabular-nums">
                    {row.outcome}
                  </span>
                </div>
                <p className="text-sm font-bold text-zinc-900">{row.location}</p>
                <p className="text-xs leading-relaxed text-zinc-600">
                  {row.scope}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop/Tablet Clean Borderless-Outer Table (>=640px) */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-zinc-200 text-xs uppercase tracking-wider text-zinc-500">
                <tr>
                  <th className="py-3.5 pr-4 font-semibold">Ref</th>
                  <th className="py-3.5 px-4 font-semibold">Site Location</th>
                  <th className="py-3.5 px-4 font-semibold">
                    System &amp; Fabrication Scope
                  </th>
                  <th className="py-3.5 pl-4 font-semibold text-right">
                    Target Result
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {TRACK_RECORD.map((row) => (
                  <tr
                    key={row.ref}
                    className="transition-colors hover:bg-zinc-50"
                  >
                    <td className="py-4 pr-4 font-mono text-xs font-semibold text-zinc-500 whitespace-nowrap">
                      {row.ref}
                    </td>
                    <td className="py-4 px-4 font-semibold text-zinc-900">
                      {row.location}
                    </td>
                    <td className="py-4 px-4 text-zinc-600">{row.scope}</td>
                    <td className="py-4 pl-4 text-right font-mono text-xs font-bold text-[#0e3a40] tabular-nums whitespace-nowrap">
                      {row.outcome}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 border-t border-zinc-200 pt-4 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between text-xs text-zinc-500">
            <div>
              <span className="font-semibold text-zinc-700">Coverage: </span>
              <span>
                Pulau Pinang (Butterworth, Perai, Batu Kawan) &bull; Kedah &bull;
                Perak &bull; Peninsular Malaysia
              </span>
            </div>
            <div className="font-mono text-[11px] text-zinc-600">
              Standards: [ASTM C423] &bull; [ISO 354] &bull; [BS 476 Class 0]
            </div>
          </div>
        </div>
      </section>

      <QuickContactStrip />
    </div>
  );
}
