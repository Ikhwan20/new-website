import React, { Suspense } from "react";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/company";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CopyAddressButton } from "@/components/copy-address-button";
import { RfqForm } from "@/components/rfq-form";
import {
  MailIcon,
  MapPinIcon,
  MessageIcon,
  PhoneIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Request for Quote (RFQ)",
  description:
    "Submit product specifications, project quantities, or CAD/PDF drawings to North Engineering Works in Butterworth, Penang.",
};

export default function RfqPage() {
  return (
    <div className="bg-white">
      <div className="border-b border-zinc-300 bg-[#f2f4f4]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Request for Quote (RFQ)" },
            ]}
          />
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Request for Quote (RFQ)
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-700">
            Submit project quantities or tender drawings for acoustic panels,
            louvres, enclosures, or custom steel fabrication. Target turnaround:
            1 business day.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels Column (Top on Mobile, Right on Desktop) */}
          <aside className="order-1 lg:order-2 lg:col-span-4 space-y-5">
            <div className="rounded border border-zinc-300 bg-[#0e3a40] p-5 text-white">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#5eead4]">
                Urgent Site Enquiry?
              </h2>
              <p className="mt-1.5 text-sm text-zinc-200">
                Call or WhatsApp our Butterworth engineering desk directly.
              </p>
              <div className="mt-4 space-y-2.5">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 rounded bg-white px-4 py-2.5 text-sm font-semibold text-[#0e3a40] hover:bg-zinc-100 tabular-nums"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>Call {COMPANY_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
                >
                  <MessageIcon className="h-4 w-4" />
                  <span>WhatsApp {COMPANY_INFO.whatsappDisplay}</span>
                </a>
              </div>
            </div>

            <div className="rounded border border-zinc-300 bg-[#f2f4f4] p-5 text-sm">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0e3a40]">
                Workshop &amp; Office
              </h2>
              <p className="mt-2 font-bold text-zinc-900">
                {COMPANY_INFO.name}
              </p>
              <p className="font-mono text-xs text-zinc-600 tabular-nums">
                SSM: {COMPANY_INFO.ssmNumber}
              </p>
              <div className="mt-3 flex items-start gap-2 text-zinc-700">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0e3a40]" />
                <span>{COMPANY_INFO.fullAddress}</span>
              </div>
              <div className="mt-3 flex items-center gap-2 text-zinc-700">
                <MailIcon className="h-4 w-4 shrink-0 text-[#0e3a40]" />
                <a
                  href={`mailto:${COMPANY_INFO.salesEmail}`}
                  className="hover:underline"
                >
                  {COMPANY_INFO.salesEmail}
                </a>
              </div>
              <div className="mt-4 border-t border-zinc-300 pt-3 text-xs text-zinc-600 space-y-1">
                {COMPANY_INFO.operatingHours.map((hrs) => (
                  <p key={hrs}>{hrs}</p>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <CopyAddressButton />
                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-[2px] bg-[#0e3a40] px-3 py-2 text-xs font-semibold text-white hover:bg-[#134e4a]"
                >
                  Google Maps
                </a>
                <a
                  href={COMPANY_INFO.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-[2px] bg-[#0f766e] px-3 py-2 text-xs font-semibold text-white hover:bg-[#115e59]"
                >
                  Waze
                </a>
              </div>
            </div>
          </aside>

          {/* RFQ Form Column */}
          <div className="order-2 lg:order-1 lg:col-span-8">
            <Suspense
              fallback={
                <div className="rounded border border-zinc-300 bg-[#f2f4f4] p-6 text-sm text-zinc-600">
                  Loading RFQ form...
                </div>
              }
            >
              <RfqForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
