"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  PRODUCTS,
  type ProductApplication,
  type ProductCategory,
} from "@/lib/products";
import { AddToQuoteButton } from "./add-to-quote-button";
import { FileDownIcon } from "./icons";

const CATEGORIES: { value: "all" | ProductCategory; label: string }[] = [
  { value: "all", label: "All Products" },
  { value: "acoustic", label: "Acoustic Solutions" },
  { value: "fabrication", label: "Industrial Fabrication" },
];

const APPLICATIONS: ProductApplication[] = [
  "Factory / Plant",
  "Generator / HVAC",
  "Commercial / Office",
];

export function ProductCatalogueClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = searchParams.get("category");
  const validCategory: "all" | ProductCategory =
    initialCategory === "acoustic" || initialCategory === "fabrication"
      ? initialCategory
      : "all";

  const initialApp = searchParams.get("app") as ProductApplication | null;
  const validApp = APPLICATIONS.includes(initialApp as ProductApplication)
    ? (initialApp as ProductApplication)
    : null;

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  const selectedCategory = validCategory;
  const selectedApp = validApp;

  const updateUrlFilters = (
    nextCategory: "all" | ProductCategory,
    nextApp: ProductApplication | null
  ) => {
    const params = new URLSearchParams();
    if (nextCategory !== "all") params.set("category", nextCategory);
    if (nextApp) params.set("app", nextApp);
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const catMatch =
        selectedCategory === "all" || product.category === selectedCategory;
      const appMatch =
        !selectedApp || product.applications.includes(selectedApp);
      return catMatch && appMatch;
    });
  }, [selectedCategory, selectedApp]);

  const activeFilterCount =
    (selectedCategory !== "all" ? 1 : 0) + (selectedApp ? 1 : 0);

  const filterControls = (
    <div className="space-y-6">
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#0e3a40]">
          Product Category
        </h2>
        <div className="mt-2.5 space-y-1.5">
          {CATEGORIES.map((cat) => {
            const checked = selectedCategory === cat.value;
            return (
              <label
                key={cat.value}
                className="flex cursor-pointer items-center gap-2.5 rounded px-2 py-1.5 text-sm text-zinc-800 hover:bg-zinc-200/70"
              >
                <input
                  type="radio"
                  name="category"
                  checked={checked}
                  onChange={() => updateUrlFilters(cat.value, selectedApp)}
                  className="h-4 w-4 accent-[#0e3a40]"
                />
                <span className={checked ? "font-semibold text-[#0e3a40]" : ""}>
                  {cat.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="border-t border-zinc-300 pt-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#0e3a40]">
          Application Environment
        </h2>
        <div className="mt-2.5 space-y-1.5">
          <label className="flex cursor-pointer items-center gap-2.5 rounded px-2 py-1.5 text-sm text-zinc-800 hover:bg-zinc-200/70">
            <input
              type="radio"
              name="application"
              checked={selectedApp === null}
              onChange={() => updateUrlFilters(selectedCategory, null)}
              className="h-4 w-4 accent-[#0e3a40]"
            />
            <span className={selectedApp === null ? "font-semibold text-[#0e3a40]" : ""}>
              All Applications
            </span>
          </label>
          {APPLICATIONS.map((app) => {
            const checked = selectedApp === app;
            return (
              <label
                key={app}
                className="flex cursor-pointer items-center gap-2.5 rounded px-2 py-1.5 text-sm text-zinc-800 hover:bg-zinc-200/70"
              >
                <input
                  type="radio"
                  name="application"
                  checked={checked}
                  onChange={() => updateUrlFilters(selectedCategory, app)}
                  className="h-4 w-4 accent-[#0e3a40]"
                />
                <span className={checked ? "font-semibold text-[#0e3a40]" : ""}>
                  {app}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <div className="border-t border-zinc-300 pt-4">
          <button
            type="button"
            onClick={() => updateUrlFilters("all", null)}
            className="w-full rounded border border-zinc-400 bg-white px-3 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-100"
          >
            Reset Filters ({activeFilterCount})
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen((prev) => !prev)}
          aria-expanded={mobileFiltersOpen}
          className="flex w-full items-center justify-between rounded border border-zinc-300 bg-[#f2f4f4] px-4 py-3 text-sm font-semibold text-[#0e3a40]"
        >
          <span>
            Filter Products{" "}
            {activeFilterCount > 0 ? `(${activeFilterCount} active)` : ""}
          </span>
          <span className="text-xs">{mobileFiltersOpen ? "Hide" : "Show"}</span>
        </button>
        {mobileFiltersOpen && (
          <div className="mt-2 rounded border border-zinc-300 bg-[#f2f4f4] p-4">
            {filterControls}
          </div>
        )}
      </div>

      {/* Desktop Filter Sidebar */}
      <aside className="hidden lg:block lg:col-span-3">
        <div className="rounded border border-zinc-300 bg-[#f2f4f4] p-5">
          {filterControls}
        </div>
      </aside>

      {/* Product Grid / Spec Table */}
      <div className="lg:col-span-9">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border border-zinc-300 bg-[#f2f4f4] px-4 py-2.5 text-xs text-zinc-700">
          <span>
            Showing{" "}
            <strong className="text-zinc-900 tabular-nums">
              {filteredProducts.length}
            </strong>{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </span>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-zinc-600">
              Un-gated PDF datasheets
            </span>
            <div
              role="group"
              aria-label="Catalogue view mode"
              className="inline-flex border border-zinc-400 bg-white"
            >
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`px-3 py-1 text-xs font-semibold transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#0e3a40] text-white"
                    : "text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                Grid View
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`border-l border-zinc-400 px-3 py-1 text-xs font-semibold transition-colors ${
                  viewMode === "table"
                    ? "bg-[#0e3a40] text-white"
                    : "text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                Spec Table
              </button>
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="border border-zinc-300 bg-white p-8 text-center">
            <p className="text-base font-semibold text-zinc-900">
              No products match the selected filters.
            </p>
            <p className="mt-1 text-sm text-zinc-600">
              Try clearing your filters or submit a custom fabrication RFQ.
            </p>
            <div className="mt-4 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => updateUrlFilters("all", null)}
                className="border border-zinc-400 px-4 py-2 text-xs font-semibold text-[#0e3a40] hover:bg-zinc-100"
              >
                Reset Filters
              </button>
              <Link
                href="/rfq"
                className="bg-[#0f766e] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115e59]"
              >
                Custom RFQ
              </Link>
            </div>
          </div>
        ) : viewMode === "table" ? (
          <div className="overflow-x-auto border border-zinc-300 bg-white">
            <table className="min-w-[720px] w-full border-collapse text-left text-xs">
              <thead className="border-b border-zinc-300 bg-[#f2f4f4] uppercase tracking-wider text-[#0e3a40]">
                <tr>
                  <th className="px-4 py-3 font-bold">SKU</th>
                  <th className="px-4 py-3 font-bold">Product</th>
                  <th className="px-4 py-3 font-bold">Primary Spec</th>
                  <th className="px-4 py-3 font-bold">Secondary Spec</th>
                  <th className="px-4 py-3 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {filteredProducts.map((product, idx) => (
                  <tr
                    key={product.slug}
                    className={`transition-colors hover:bg-teal-50/50 ${
                      idx % 2 === 0 ? "bg-white" : "bg-zinc-50"
                    }`}
                  >
                    <td className="px-4 py-3 font-mono font-bold text-[#0e3a40] tabular-nums whitespace-nowrap">
                      {product.sku}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-sm font-bold text-zinc-900 hover:text-[#0e3a40] hover:underline"
                      >
                        {product.name}
                      </Link>
                      <span className="mt-0.5 block text-[11px] text-zinc-500">
                        {product.categoryLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold text-zinc-800 tabular-nums">
                      {product.keySpecs[0]?.label}: {product.keySpecs[0]?.value}
                    </td>
                    <td className="px-4 py-3 font-mono text-zinc-700 tabular-nums">
                      {product.keySpecs[1]?.label}: {product.keySpecs[1]?.value}
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <a
                          href={product.datasheetPath}
                          download
                          className="border border-zinc-300 bg-white px-2.5 py-1.5 font-semibold text-zinc-700 hover:bg-zinc-100"
                        >
                          PDF
                        </a>
                        <AddToQuoteButton
                          sku={product.sku}
                          name={product.name}
                          variant="compact"
                        />
                        <Link
                          href={`/products/${product.slug}`}
                          className="bg-[#0e3a40] px-2.5 py-1.5 font-semibold text-white hover:bg-[#134e4a]"
                        >
                          Specs
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredProducts.map((product) => {
              const isSvg = product.images[0].src.endsWith(".svg");
              return (
              <article
                key={product.slug}
                className="flex flex-col justify-between border border-zinc-300 bg-white overflow-hidden"
              >
                <div>
                  <Link
                    href={`/products/${product.slug}`}
                    className="group relative block overflow-hidden border-b border-zinc-200 bg-[#f2f4f4]"
                  >
                    <Image
                      src={product.images[0].src}
                      alt={product.images[0].alt}
                      width={640}
                      height={480}
                      className={`h-48 sm:h-56 w-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                        isSvg ? "object-contain p-3" : "object-cover"
                      }`}
                    />
                    <span className="absolute left-0 top-0 bg-[#0e3a40] px-2.5 py-1 font-mono text-[11px] font-semibold text-white tabular-nums">
                      SKU: {product.sku}
                    </span>
                  </Link>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="bg-[#f2f4f4] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#0e3a40]">
                        {product.categoryLabel}
                      </span>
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
                    <h2 className="mt-2.5 text-lg font-bold leading-snug text-zinc-900">
                      <Link
                        href={`/products/${product.slug}`}
                        className="hover:text-[#0e3a40] hover:underline"
                      >
                        {product.name}
                      </Link>
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600">
                      {product.shortSummary}
                    </p>
                    <dl className="mt-4 space-y-1.5 border-t border-zinc-200 pt-3 text-xs">
                      {product.keySpecs.map((spec) => (
                        <div
                          key={spec.label}
                          className="flex justify-between gap-2"
                        >
                          <dt className="text-zinc-600">{spec.label}</dt>
                          <dd className="font-mono font-semibold text-zinc-900 text-right tabular-nums">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div className="border-t border-zinc-200 bg-[#f2f4f4] p-3.5 grid grid-cols-2 gap-2.5">
                  <Link
                    href={`/products/${product.slug}`}
                    className="border border-zinc-400 bg-white px-3 py-2.5 text-center text-xs font-semibold text-[#0e3a40] hover:bg-zinc-100"
                  >
                    View Specs
                  </Link>
                  <Link
                    href={`/rfq?product=${encodeURIComponent(
                      product.name
                    )}&sku=${encodeURIComponent(product.sku)}`}
                    className="bg-[#0f766e] px-3 py-2.5 text-center text-xs font-semibold text-white hover:bg-[#115e59]"
                  >
                    Enquire
                  </Link>
                </div>
              </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
