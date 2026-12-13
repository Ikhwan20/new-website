import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/company";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CurlecPayForm } from "@/components/curlec-pay-form";

export const metadata: Metadata = {
  title: "Invoice & Quotation Settlement (Curlec)",
  description:
    "Settle issued North Engineering Works quotations or invoices via Curlec FPX online banking or card.",
};

export default function PayPage() {
  return (
    <div className="bg-white">
      <div className="border-b border-zinc-300 bg-[#f2f4f4]">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Invoice & Quotation Settlement" },
            ]}
          />
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Invoice &amp; Quotation Settlement
          </h1>
          <p className="mt-2 text-sm text-zinc-700">
            Pay issued {COMPANY_INFO.name} invoices or confirmed quotation
            deposits online via Curlec (FPX / Card).
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-6">
        <CurlecPayForm />

        <div className="rounded border border-zinc-300 bg-[#f2f4f4] p-4 text-xs text-zinc-700">
          <strong>Important:</strong> Please ensure you already hold an official
          Invoice or Quotation reference number from {COMPANY_INFO.name} before
          making payment. For new orders or custom fabrication pricing,{" "}
          <Link
            href="/rfq"
            className="font-semibold text-[#0f766e] underline underline-offset-2"
          >
            submit a Request for Quote (RFQ)
          </Link>{" "}
          first.
        </div>
      </div>
    </div>
  );
}
