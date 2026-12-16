import React from "react";
import Link from "next/link";
import Image from "next/image";
import { COMPANY_INFO } from "@/lib/company";
import { PRODUCTS } from "@/lib/products";
import { QuickContactStrip } from "@/components/quick-contact-strip";
import { AddToQuoteButton } from "@/components/add-to-quote-button";
import { ArrowRightIcon, CheckIcon, FileDownIcon } from "@/components/icons";

const APPLICATION_MATRIX = [
  {
    code: "APP-01",
    title: "Factory & Production Floors",
    href: "/products?app=Factory+%2F+Plant",
    challenge: "High reverberation from stamping presses, CNC lines, and packaging halls.",
    solution: "Perforated Steel Wall Panels (NEW-AP-50) & Ceiling Baffles (NEW-CB-50).",
    target: "NRC [0.85 – 0.90]",
  },
  {
    code: "APP-02",
    title: "Generator, Chiller & HVAC Plant Rooms",
    href: "/products?app=Generator+%2F+HVAC",
    challenge: "Boundary noise limits (DOE) and air-intake noise breakout.",
    solution: "150/300mm Acoustic Weather Louvres (NEW-AL-150) & Steel Enclosures.",
    target: "14 – 30 dB(A) Drop",
  },
  {
    code: "APP-03",
    title: "Commercial & M&E Service Corridors",
    href: "/products?app=Commercial+%2F+Office",
    challenge: "Class 0 fire compliance and durable washable acoustic wall lining.",
    solution: "Powder-coated perforated GI cassettes and clean-finish ceiling baffles.",
    target: "BS 476 Class 0",
  },
];

const TRACK_RECORD = [
  {
    ref: "REF-01 [Sample]",
    location: "Perai Industrial Estate, Penang",
    scope: "500 kVA Standby Generator Acoustic Enclosure & Intake Weather Louvres",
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
    scope: "Suspended Dual-Face Acoustic Ceiling Baffle Array for High-Bay Floor",
    outcome: "Class 0 Core",
  },
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. Full-Bleed Background Image Hero with High-Contrast Petrol Teal Scrim */}
      <section className="relative overflow-hidden border-b border-teal-950 bg-[#0e3a40] text-white">
        <Image
          src="/images/hero-workshop.jpg"
          alt="Industrial manufacturing hall with perforated steel acoustic wall panels"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Monochromatic Petrol Teal legibility scrim keeping workshop photo visible on right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0e3a40]/85 lg:bg-[linear-gradient(90deg,rgba(14,58,64,0.94)_0%,rgba(14,58,64,0.82)_50%,rgba(14,58,64,0.40)_100%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="py-7 sm:py-12 lg:py-20 max-w-2xl">
            <div className="animate-hero-1 border-l-4 border-[#b45309] pl-3.5 sm:pl-4">
              <p className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#5eead4]">
                Butterworth, Pulau Pinang &bull; SSM {COMPANY_INFO.ssmNumber}
              </p>
              <h1 className="mt-1.5 sm:mt-2 text-2xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
                {COMPANY_INFO.name}: Acoustic Systems &amp; Industrial Fabrication
              </h1>
            </div>

            <p className="animate-hero-2 mt-3 sm:mt-5 text-sm sm:text-base leading-relaxed text-zinc-100">
              An engineering-driven manufacturer in Butterworth, Penang
              delivering practical noise control systems, custom steel
              fabrications, and mechanical solutions for industrial plants,
              M&amp;E contractors, and commercial facilities across Malaysia.
            </p>

            <div className="animate-hero-3 mt-5 sm:mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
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

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-teal-100">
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

        {/* Flush Full-Width Bottom Engineering Spec Strip */}
        <div className="relative border-t border-teal-900 bg-[#09282c]/95">
          <div className="mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-4">
            <div className="border-b border-r border-zinc-700/80 px-4 py-3 lg:border-b-0">
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                Acoustic Line
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-semibold text-white">
                Panels, Louvres &amp; Baffles
              </p>
            </div>
            <div className="border-b border-zinc-700/80 px-4 py-3 lg:border-b-0 lg:border-r">
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                Typical Absorption
              </p>
              <p className="mt-0.5 font-mono text-xs sm:text-sm font-semibold text-[#5eead4] tabular-nums">
                NRC [0.85 – 0.90]
              </p>
            </div>
            <div className="border-r border-zinc-700/80 px-4 py-3">
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                Workshop Base
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-semibold text-white">
                Bagan Dalam, Butterworth
              </p>
            </div>
            <div className="px-4 py-3">
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                RFQ Turnaround
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-semibold text-white">
                1 Business Day (CAD/PDF)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 1.5 Company Profile & Core Divisions */}
      <section className="border-b border-zinc-300 bg-[#f2f4f4]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Company Profile Overview */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#b45309]">
                Company Profile
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-[-0.02em] text-zinc-900">
                Practical Engineering Built for Industrial Reliability
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-700">
                {COMPANY_INFO.name} (SSM: {COMPANY_INFO.ssmNumber}) is a
                Butterworth-based engineering company specializing in industrial
                noise control, custom sheet metal fabrication, mechanical
                housings, and site-ready acoustic integration.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-700">
                We work directly with factory engineers, M&amp;E consultants,
                and project contractors—combining acoustic sizing with in-house
                steel fabrication to deliver durable, specification-compliant
                systems.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
                <Link
                  href="/capabilities"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0e3a40] hover:text-[#0f766e] hover:underline"
                >
                  <span>Read Full Profile &amp; Track Record</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Two Direct Division Entry Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-px border border-zinc-300 bg-zinc-300 sm:grid-cols-2">
              <div className="flex flex-col justify-between bg-white p-5">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
                    Division 01 / Noise Control
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-zinc-900">
                    Acoustic Products
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                    Perforated galvanized steel acoustic wall panels,
                    weatherproof intake/exhaust acoustic louvres, and suspended
                    high-bay ceiling baffles.
                  </p>
                  <ul className="mt-3 space-y-1 text-xs text-zinc-700">
                    <li className="flex items-center gap-1.5">
                      <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                      <span>NRC up to [0.90] (ASTM C423)</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                      <span>BS 476 Class 0 fire-rated mineral wool</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-5">
                  <Link
                    href="/products?category=acoustic"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#0f766e] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#115e59] active:scale-[0.98] transition-all duration-150"
                  >
                    <span>Explore Acoustic Products</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-white p-5">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b45309]">
                    Division 02 / Steel &amp; Enclosures
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-zinc-900">
                    Industrial Fabrication
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                    Custom-built acoustic generator canopies, compressor
                    housings, duct silencers, and CNC-punched or welded sheet
                    metal components.
                  </p>
                  <ul className="mt-3 space-y-1 text-xs text-zinc-700">
                    <li className="flex items-center gap-1.5">
                      <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                      <span>Mild steel, GI, Aluminium &amp; Stainless Steel</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                      <span>Custom CAD shop drawings &amp; powder coat</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-5">
                  <Link
                    href="/products?category=fabrication"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-[#0e3a40] bg-white px-4 py-2.5 text-xs font-semibold text-[#0e3a40] hover:bg-zinc-100 active:scale-[0.98] transition-all duration-150"
                  >
                    <span>Explore Fabrication Line</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Industries Served Strip */}
          <div className="mt-8 border-t border-zinc-300 pt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-zinc-700">
            <span className="font-mono font-semibold uppercase tracking-wider text-[#0e3a40]">
              Industries Served:
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-medium">
              <span>Manufacturing &amp; Stamping Plants</span>
              <span className="text-zinc-400" aria-hidden="true">/</span>
              <span>M&amp;E Generator &amp; Chiller Rooms</span>
              <span className="text-zinc-400" aria-hidden="true">/</span>
              <span>Semiconductor &amp; Cleanroom Facilities</span>
              <span className="text-zinc-400" aria-hidden="true">/</span>
              <span>Commercial Buildings</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Product Lines — Architectural 2x2 Hairline Spec Grid */}
      <section className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12 lg:py-16">
        <div className="flex flex-col gap-2 sm:gap-3 border-b-2 border-[#0e3a40] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0f766e]">
              Product Catalogue (Sample Lineup)
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-3xl">
              Acoustic &amp; Industrial Fabrication Systems
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0e3a40] hover:underline"
          >
            <span>Filter All Products</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        {/* Hairline 1px Structural Grid (No rounded SaaS card borders) */}
        <div className="mt-6 grid grid-cols-1 gap-px border border-zinc-300 bg-zinc-300 lg:grid-cols-2">
          {PRODUCTS.map((product) => (
            <article
              key={product.slug}
              className="flex flex-col justify-between bg-white sm:flex-row"
            >
              {/* Photo Column */}
              <Link
                href={`/products/${product.slug}`}
                className="group relative block overflow-hidden shrink-0 bg-[#f2f4f4] sm:w-56 md:w-64 border-b border-zinc-200 sm:border-b-0 sm:border-r"
              >
                <Image
                  src={product.images[0].src}
                  alt={product.images[0].alt}
                  width={640}
                  height={480}
                  className="h-44 w-full object-cover sm:h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute left-0 top-0 bg-[#0e3a40] px-2.5 py-1 font-mono text-[11px] font-semibold text-white tabular-nums">
                  {product.sku}
                </span>
              </Link>

              {/* Technical Summary Column */}
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                      {product.categoryLabel}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={product.datasheetPath}
                        download
                        title={`Download ${product.sku} PDF Spec Sheet`}
                        className="inline-flex items-center gap-1 border border-zinc-300 bg-[#f2f4f4] px-2 py-1 text-[11px] font-semibold text-zinc-700 hover:border-zinc-500 hover:bg-zinc-200"
                      >
                        <FileDownIcon className="h-3 w-3" />
                        <span>PDF</span>
                      </a>
                      <AddToQuoteButton
                        sku={product.sku}
                        name={product.name}
                        variant="compact"
                      />
                    </div>
                  </div>
                  <h3 className="mt-2 text-base font-bold leading-snug text-zinc-900">
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:text-[#0e3a40] hover:underline"
                    >
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                    {product.shortSummary}
                  </p>

                  <dl className="mt-3.5 divide-y divide-zinc-200 border-y border-zinc-200 text-xs">
                    {product.keySpecs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex justify-between gap-2 py-1.5"
                      >
                        <dt className="text-zinc-600">{spec.label}</dt>
                        <dd className="font-mono font-semibold text-zinc-900 text-right tabular-nums">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Link
                    href={`/products/${product.slug}`}
                    className="border border-[#0e3a40] bg-white px-3 py-2.5 text-center text-xs font-semibold text-[#0e3a40] hover:bg-zinc-100 transition-colors"
                  >
                    View Specs
                  </Link>
                  <Link
                    href={`/rfq?product=${encodeURIComponent(
                      product.name
                    )}&sku=${encodeURIComponent(product.sku)}`}
                    className="bg-[#0f766e] px-3 py-2.5 text-center text-xs font-semibold text-white hover:bg-[#115e59] transition-colors"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Applications & Acoustic Target Matrix */}
      <section className="border-y border-zinc-300 bg-[#f2f4f4]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="text-xl font-bold tracking-tight text-zinc-900">
              Where Our Systems Are Installed
            </h2>
            <p className="text-xs text-zinc-600">
              Select an environment to filter compatible acoustic and
              fabrication units.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-px border border-zinc-300 bg-zinc-300 md:grid-cols-3">
            {APPLICATION_MATRIX.map((item) => (
              <Link
                key={item.code}
                href={item.href}
                className="group flex flex-col justify-between bg-white p-5 hover:bg-zinc-50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#0f766e]">
                      {item.code}
                    </span>
                    <span className="border border-zinc-300 bg-[#f2f4f4] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0e3a40] tabular-nums">
                      {item.target}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-zinc-900 group-hover:text-[#0e3a40]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                    <strong>Problem:</strong> {item.challenge}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-700">
                    <strong>System:</strong> {item.solution}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0e3a40] group-hover:text-[#0f766e]">
                  <span>Filter Matching Products</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Representative Project Track Record (Option B) + Coverage Strip */}
      <section className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12 lg:py-14">
        <div className="flex flex-col gap-2 sm:gap-3 border-b-2 border-[#0e3a40] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0f766e]">
              Project Track Record
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-2xl">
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

        {/* Mobile Stacked Track Record Cards (<640px) */}
        <div className="mt-6 divide-y divide-zinc-300 border border-zinc-300 bg-white sm:hidden">
          {TRACK_RECORD.map((row) => (
            <div key={row.ref} className="p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-[#b45309]">
                  {row.ref}
                </span>
                <span className="border border-zinc-300 bg-[#f2f4f4] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0e3a40] tabular-nums">
                  {row.outcome}
                </span>
              </div>
              <p className="text-sm font-bold text-zinc-900">{row.location}</p>
              <p className="text-xs leading-relaxed text-zinc-600">{row.scope}</p>
            </div>
          ))}
        </div>

        {/* Desktop/Tablet Hairline Table (>=640px) */}
        <div className="mt-6 hidden sm:block overflow-hidden border border-zinc-300 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-zinc-300 bg-[#f2f4f4] text-xs uppercase tracking-wider text-[#0e3a40]">
              <tr>
                <th className="px-4 py-3 font-bold">Ref</th>
                <th className="px-4 py-3 font-bold">Site Location</th>
                <th className="px-4 py-3 font-bold">System &amp; Fabrication Scope</th>
                <th className="px-4 py-3 font-bold text-right">Target Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {TRACK_RECORD.map((row, idx) => (
                <tr
                  key={row.ref}
                  className={`transition-colors hover:bg-teal-50/50 ${
                    idx % 2 === 0 ? "bg-white" : "bg-zinc-50"
                  }`}
                >
                  <td className="px-4 py-3.5 font-mono text-xs font-bold text-[#b45309] whitespace-nowrap">
                    {row.ref}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-zinc-900">
                    {row.location}
                  </td>
                  <td className="px-4 py-3.5 text-zinc-700">{row.scope}</td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs font-bold text-[#0e3a40] tabular-nums whitespace-nowrap">
                    {row.outcome}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-x border-b border-zinc-300 bg-[#f2f4f4] px-4 py-3.5 sm:px-5 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between text-xs">
          <div className="text-zinc-700">
            <span className="font-mono font-bold uppercase tracking-wider text-[#0e3a40]">
              Coverage:{" "}
            </span>
            <span>
              Pulau Pinang (Butterworth, Perai, Batu Kawan) &bull; Kedah &bull;
              Perak &bull; Peninsular Malaysia
            </span>
          </div>
          <div className="font-mono text-[11px] font-semibold text-[#0e3a40]">
            Standards: [ASTM C423] &bull; [ISO 354] &bull; [BS 476 Class 0]
          </div>
        </div>
      </section>

      <QuickContactStrip />
    </div>
  );
}
