import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductCatalogueClient } from "@/components/product-catalogue-client";
import { QuickContactStrip } from "@/components/quick-contact-strip";

export const metadata: Metadata = {
  title: "Product Catalogue",
  description:
    "Browse acoustic panels, weatherproof acoustic louvres, ceiling baffles, and custom industrial steel fabrication by North Engineering Works.",
};

export default function ProductsPage() {
  return (
    <div className="bg-white">
      <div className="border-b border-zinc-300 bg-[#f2f4f4]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Products" }]}
          />
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Product Catalogue
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-700">
            Acoustic noise control systems and industrial steel fabrications.
            Filter by product line or installation environment.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <Suspense
          fallback={
            <div className="rounded border border-zinc-300 bg-[#f2f4f4] p-8 text-sm text-zinc-600">
              Loading product catalogue...
            </div>
          }
        >
          <ProductCatalogueClient />
        </Suspense>
      </div>

      <QuickContactStrip />
    </div>
  );
}
