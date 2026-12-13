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

const CAPABILITY_ROWS = [
  {
    no: "01",
    title: "Acoustic Engineering & Sizing",
    detail:
      "Reverberation reduction, insertion loss sizing, and DOE boundary noise mitigation for M&E plant rooms and factories.",
  },
  {
    no: "02",
    title: "In-House Sheet Metal Fabrication",
    detail:
      "CNC punching, shearing, press-brake bending, and MIG/TIG welding across mild steel, galvanized steel, aluminium, and stainless steel.",
  },
  {
    no: "03",
    title: "Shop Drawings & Tender Datasheets",
    detail:
      "Un-gated PDF technical datasheets, CAD mounting details, and consultant submission packages ready for fast approval.",
  },
  {
    no: "04",
    title: "Northern Corridor Site Measurement & Supply",
    detail:
      "Direct Butterworth fabrication serving Penang, Kedah, Perak, and nationwide project delivery across Peninsular Malaysia.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. Architectural 50/50 Split Hero */}
      <section className="border-b border-teal-950 bg-[#0e3a40] text-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 6 Columns: Solid High-Contrast Editorial Copy */}
            <div className="lg:col-span-6 px-4 py-12 sm:px-6 lg:py-16 lg:pr-10 flex flex-col justify-center">
              <div className="border-l-4 border-[#b45309] pl-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#5eead4]">
                  Butterworth, Pulau Pinang &bull; SSM {COMPANY_INFO.ssmNumber}
                </p>
                <h1 className="mt-2 text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-[40px] lg:leading-[1.1]">
                  Industrial Acoustic Systems &amp; Engineering Fabrication
                </h1>
              </div>

              <p className="mt-5 text-base leading-relaxed text-zinc-200">
                Direct manufacturer and fabricator of modular perforated acoustic
                panels, weatherproof acoustic louvres, ceiling baffles, and custom
                steel machine enclosures for factories, M&amp;E plant rooms, and
                contractors across Malaysia.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/products?category=acoustic"
                  className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white hover:bg-[#115e59] transition-colors"
                >
                  <span>Browse Acoustic Catalogue</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/rfq"
                  className="inline-flex items-center justify-center rounded-[2px] border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-[#0e3a40] hover:bg-zinc-100 transition-colors"
                >
                  Request a Quote (RFQ)
                </Link>
              </div>
            </div>

            {/* Right 6 Columns: Unobstructed Industrial Workshop Photography */}
            <div className="relative min-h-[260px] sm:min-h-[320px] lg:col-span-6 lg:min-h-[430px] border-t border-teal-900 lg:border-t-0 lg:border-l">
              <Image
                src="/images/hero-workshop.jpg"
                alt="Industrial manufacturing hall with perforated steel acoustic wall panels"
                fill
                priority
                className="object-cover object-center"
              />
              <div className="absolute bottom-0 right-0 bg-[#09282c]/90 px-3 py-1.5 font-mono text-[11px] text-teal-100">
                Perforated Acoustic Wall System &amp; CNC Workshop
              </div>
            </div>
          </div>

          {/* Flush Bottom Engineering Spec Strip */}
          <div className="grid grid-cols-2 border-t border-teal-900 bg-[#09282c] lg:grid-cols-4">
            <div className="border-b border-r border-zinc-700 px-4 py-3.5 lg:border-b-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Acoustic Line
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-semibold text-white">
                Panels, Louvres &amp; Baffles
              </p>
            </div>
            <div className="border-b border-zinc-700 px-4 py-3.5 lg:border-b-0 lg:border-r">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Typical Absorption
              </p>
              <p className="mt-0.5 font-mono text-xs sm:text-sm font-semibold text-[#5eead4] tabular-nums">
                NRC [0.85 – 0.90]
              </p>
            </div>
            <div className="border-r border-zinc-700 px-4 py-3.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Workshop Base
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-semibold text-white">
                Bagan Dalam, Butterworth
              </p>
            </div>
            <div className="px-4 py-3.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                RFQ Turnaround
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-semibold text-white">
                1 Business Day (CAD/PDF)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 1.5 Corporate Credentials & Sectors Strip */}
      <section className="border-b border-zinc-300 bg-[#f2f4f4]">
        <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-zinc-700">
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
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="flex flex-col gap-3 border-b-2 border-[#0e3a40] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0f766e]">
              Product Catalogue (Sample Lineup)
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-3xl">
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
                className="relative block shrink-0 bg-[#f2f4f4] sm:w-56 md:w-64 border-b border-zinc-200 sm:border-b-0 sm:border-r"
              >
                <Image
                  src={product.images[0].src}
                  alt={product.images[0].alt}
                  width={640}
                  height={480}
                  className="h-52 w-full object-cover sm:h-full"
                />
                <span className="absolute left-0 top-0 bg-[#0e3a40] px-2.5 py-1 font-mono text-[11px] font-semibold text-white tabular-nums">
                  {product.sku}
                </span>
              </Link>

              {/* Technical Summary Column */}
              <div className="flex flex-1 flex-col justify-between p-5">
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
                    className="border border-[#0e3a40] bg-white px-3 py-2 text-center text-xs font-semibold text-[#0e3a40] hover:bg-zinc-100 transition-colors"
                  >
                    View Specs
                  </Link>
                  <Link
                    href={`/rfq?product=${encodeURIComponent(
                      product.name
                    )}&sku=${encodeURIComponent(product.sku)}`}
                    className="bg-[#0f766e] px-3 py-2 text-center text-xs font-semibold text-white hover:bg-[#115e59] transition-colors"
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
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Asymmetric Workshop & Engineering Ledger */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Framed Industrial Proof + Butterworth Info */}
          <div className="lg:col-span-5">
            <div className="border border-zinc-300 bg-[#f2f4f4]">
              <Image
                src="/images/products/generator-enclosure.jpg"
                alt="Custom steel acoustic enclosure fabricated for industrial generator yard"
                width={640}
                height={480}
                className="h-64 w-full object-cover border-b border-zinc-300 sm:h-72"
              />
              <div className="p-5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0e3a40]">
                  Butterworth Workshop &bull; Pulau Pinang
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                  All acoustic cassettes, weather louvres, and custom machine
                  housings are fabricated and inspected at our Bagan Dalam
                  workshop before site dispatch.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-zinc-300 pt-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-800">
                    <CheckIcon className="h-3.5 w-3.5 text-[#15803d]" />
                    SSM: {COMPANY_INFO.ssmNumber}
                  </span>
                  <Link
                    href="/capabilities"
                    className="font-semibold text-[#0f766e] hover:underline"
                  >
                    Workshop Capabilities &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Numbered Engineering Ledger */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0f766e]">
              Engineering &amp; Delivery Scope
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900">
              Built for Engineers, Consultants &amp; Site Contractors
            </h2>

            <div className="mt-5 divide-y divide-zinc-300 border-y border-zinc-300">
              {CAPABILITY_ROWS.map((row) => (
                <div
                  key={row.no}
                  className="flex flex-col gap-2 py-4 sm:flex-row sm:gap-5"
                >
                  <span className="font-mono text-sm font-bold text-[#0e3a40] tabular-nums shrink-0">
                    /{row.no}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-zinc-900">
                      {row.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                      {row.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border border-zinc-300 bg-[#f2f4f4] p-4">
              <div>
                <p className="text-sm font-bold text-zinc-900">
                  Have tender drawings, CAD files, or an existing invoice?
                </p>
                <p className="text-xs text-zinc-600">
                  Upload PDF/DWG/Excel in our RFQ form or settle issued invoices
                  via Curlec FPX/Card.
                </p>
              </div>
              <div className="flex shrink-0 gap-2.5">
                <Link
                  href="/pay"
                  className="border border-[#0e3a40] bg-white px-3.5 py-2 text-xs font-semibold text-[#0e3a40] hover:bg-zinc-100"
                >
                  Pay Invoice
                </Link>
                <Link
                  href="/rfq"
                  className="bg-[#0f766e] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115e59]"
                >
                  Submit RFQ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuickContactStrip />
    </div>
  );
}
