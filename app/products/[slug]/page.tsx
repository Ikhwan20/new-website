import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/company";
import { PRODUCTS, getProductBySlug } from "@/lib/products";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductGallery } from "@/components/product-gallery";
import { AddToQuoteButton } from "@/components/add-to-quote-button";
import { AreaCalculator } from "@/components/area-calculator";
import { PrintSpecButton } from "@/components/print-spec-button";
import { CheckIcon, FileDownIcon } from "@/components/icons";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${product.name} (${product.sku})`,
    description: product.shortSummary,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const rfqHref = `/rfq?product=${encodeURIComponent(
    product.name
  )}&sku=${encodeURIComponent(product.sku)}`;

  return (
    <div className="bg-white pb-24 md:pb-0">
      {/* Print-Only Corporate Spec Sheet Header */}
      <div className="hidden print:block border-b-2 border-[#0e3a40] pb-3 mb-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Image
              src="/images/logo.jpg"
              alt={COMPANY_INFO.name}
              width={1600}
              height={533}
              className="h-10 w-auto object-contain"
            />
            <p className="text-[11px] text-zinc-700">
              SSM: {COMPANY_INFO.ssmNumber} &bull; {COMPANY_INFO.fullAddress}
            </p>
          </div>
          <div className="text-right text-xs text-zinc-700 shrink-0">
            <p className="font-semibold">TECHNICAL SPECIFICATION SHEET</p>
            <p className="font-mono">SKU: {product.sku}</p>
          </div>
        </div>
      </div>

      <div className="no-print border-b border-zinc-300 bg-[#f2f4f4]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Products", href: "/products" },
              {
                label: product.categoryLabel,
                href: `/products?category=${product.category}`,
              },
              { label: product.sku },
            ]}
          />
        </div>
      </div>

      {/* Top Split: Gallery + Summary & Actions */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProductGallery images={product.images} />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#0e3a40] px-2.5 py-1 font-mono text-xs font-semibold text-white tabular-nums">
                  SKU: {product.sku}
                </span>
                <span className="border border-zinc-300 bg-[#f2f4f4] px-2.5 py-1 text-xs font-medium text-zinc-700">
                  {product.categoryLabel}
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                {product.name}
              </h1>

              <p className="mt-3 text-base leading-relaxed text-zinc-700">
                {product.shortSummary}
              </p>

              <div className="mt-6">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#0e3a40]">
                  Engineering Highlights
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Box */}
            <div className="no-print mt-8 border border-zinc-300 bg-[#f2f4f4] p-5 space-y-3">
              <Link
                href={rfqHref}
                className="block w-full bg-[#0f766e] px-5 py-3 text-center text-sm font-semibold text-white hover:bg-[#115e59] transition-colors"
              >
                Request Quote for This Product
              </Link>
              <AddToQuoteButton
                sku={product.sku}
                name={product.name}
                variant="full"
              />
              <div className="grid grid-cols-1 gap-2 border-t border-zinc-300 pt-3 sm:grid-cols-2">
                <a
                  href={product.datasheetPath}
                  download
                  className="flex items-center justify-center gap-2 border border-zinc-400 bg-white px-4 py-2 text-xs font-semibold text-[#0e3a40] hover:bg-zinc-100"
                >
                  <FileDownIcon className="h-4 w-4" />
                  <span>Download PDF ({product.datasheetSize})</span>
                </a>
                <PrintSpecButton />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications Table */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-10">
          <div>
            <h2 className="text-xl font-bold text-zinc-900">
              Technical Specifications
            </h2>
            <p className="mt-1 text-xs text-zinc-600">
              Values marked in brackets [ ] represent sample engineering targets
              pending final client test certificates.
            </p>
            <div className="mt-4 overflow-hidden border border-zinc-300">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#f2f4f4] text-[11px] sm:text-xs uppercase tracking-wider text-[#0e3a40]">
                  <tr className="border-b border-zinc-300">
                    <th className="w-2/5 px-3 py-2.5 sm:px-4 sm:py-3 font-bold">Parameter</th>
                    <th className="w-3/5 px-3 py-2.5 sm:px-4 sm:py-3 font-bold">Specification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {product.specifications.map((row, idx) => (
                    <tr
                      key={row.parameter}
                      className={`transition-colors hover:bg-teal-50/40 ${
                        idx % 2 === 0 ? "bg-white" : "bg-zinc-50"
                      }`}
                    >
                      <td className="px-3 py-2.5 sm:px-4 sm:py-3 font-medium text-zinc-700 align-top">
                        {row.parameter}
                      </td>
                      <td className="px-3 py-2.5 sm:px-4 sm:py-3 font-semibold text-zinc-900 tabular-nums align-top">
                        {row.specification}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Octave Band Table (Horizontal scroll safe on mobile) */}
          {product.octaveData && (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl font-bold text-zinc-900">
                  Octave Band Acoustic Performance
                </h2>
                <span className="no-print text-xs text-zinc-500 sm:hidden">
                  Scroll horizontally &rarr;
                </span>
              </div>
              <div className="mt-3 overflow-x-auto border border-zinc-300">
                <table className="min-w-[600px] w-full border-collapse text-center text-sm tabular-nums">
                  <thead className="bg-[#f2f4f4] text-xs font-bold uppercase text-[#0e3a40]">
                    <tr className="border-b border-zinc-300">
                      <th className="sticky left-0 bg-[#f2f4f4] px-4 py-3 text-left border-r border-zinc-300">
                        Frequency
                      </th>
                      <th className="px-3 py-3">125 Hz</th>
                      <th className="px-3 py-3">250 Hz</th>
                      <th className="px-3 py-3">500 Hz</th>
                      <th className="px-3 py-3">1 kHz</th>
                      <th className="px-3 py-3">2 kHz</th>
                      <th className="px-3 py-3">4 kHz</th>
                      <th className="bg-[#0e3a40] px-4 py-3 text-white">
                        {product.octaveData.summaryLabel}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white">
                      <td className="sticky left-0 bg-white px-4 py-3 text-left font-semibold text-zinc-800 border-r border-zinc-300">
                        {product.octaveData.metricLabel}
                      </td>
                      <td className="px-3 py-3">{product.octaveData.hz125}</td>
                      <td className="px-3 py-3">{product.octaveData.hz250}</td>
                      <td className="px-3 py-3">{product.octaveData.hz500}</td>
                      <td className="px-3 py-3">{product.octaveData.hz1000}</td>
                      <td className="px-3 py-3">{product.octaveData.hz2000}</td>
                      <td className="px-3 py-3">{product.octaveData.hz4000}</td>
                      <td className="bg-teal-50 px-4 py-3 font-bold text-[#115e59]">
                        {product.octaveData.summaryValue}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Area-to-Module Coverage Estimator */}
          {product.calculator && (
            <AreaCalculator
              sku={product.sku}
              productName={product.name}
              config={product.calculator}
            />
          )}

          {/* Typical Applications */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-zinc-300 bg-[#f2f4f4] p-5">
              <h2 className="text-base font-bold text-[#0e3a40]">
                Typical Industrial Applications
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-zinc-700 list-disc pl-5">
                {product.typicalApplications.map((app) => (
                  <li key={app}>{app}</li>
                ))}
              </ul>
            </div>

            <div className="no-print border border-zinc-300 bg-white p-5 flex flex-col justify-between">
              <div>
                <h2 className="text-base font-bold text-[#0e3a40]">
                  Custom Dimensions or Site Consultation
                </h2>
                <p className="mt-2 text-sm text-zinc-700 leading-relaxed">
                  Require non-standard module sizes, marine-grade aluminium, or
                  acoustic site measurement in Penang / Northern Malaysia?
                  Include your drawings in our RFQ form.
                </p>
              </div>
              <div className="mt-4">
                <Link
                  href={rfqHref}
                  className="inline-flex items-center justify-center bg-[#0e3a40] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#134e4a]"
                >
                  Open Pre-Filled RFQ Form &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Print-Only Footer */}
      <div className="hidden print:block mt-6 border-t border-zinc-300 pt-3 text-[10px] text-zinc-600">
        {COMPANY_INFO.name} &bull; {COMPANY_INFO.salesEmail} &bull;{" "}
        {COMPANY_INFO.phoneDisplay} &bull; Reference datasheet subject to final
        project shop drawing approval.
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t-2 border-[#0e3a40] bg-white p-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] md:hidden">
        <div className="flex items-center gap-2.5">
          <a
            href={product.datasheetPath}
            download
            className="flex-1 border border-zinc-400 bg-white py-3 text-center text-xs font-semibold text-[#0e3a40]"
          >
            Download PDF
          </a>
          <Link
            href={rfqHref}
            className="flex-1 bg-[#0f766e] py-3 text-center text-xs font-semibold text-white"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
