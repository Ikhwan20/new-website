import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/company";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CopyAddressButton } from "@/components/copy-address-button";
import {
  MailIcon,
  MapPinIcon,
  MessageIcon,
  PhoneIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact & Butterworth Location",
  description:
    "Contact North Engineering Works at Jalan Assumption, Bagan Dalam, Butterworth, Pulau Pinang. Click-to-call, WhatsApp, workshop hours, and directions.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <div className="border-b border-zinc-300 bg-[#f2f4f4]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Contact & Location" },
            ]}
          />
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Contact &amp; Workshop Location
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-700">
            Reach our Butterworth engineering and fabrication team directly for
            technical enquiries, site measurements, or order pickups.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded border border-zinc-300 bg-white p-6">
              <h2 className="text-base font-bold text-[#0e3a40]">
                Direct Communication Channels
              </h2>
              <div className="mt-4 space-y-3">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-3 rounded border border-zinc-300 bg-[#f2f4f4] px-4 py-3 text-sm font-semibold text-zinc-900 hover:border-[#0e3a40]"
                >
                  <PhoneIcon className="h-4 w-4 text-[#0e3a40]" />
                  <div>
                    <span className="block text-xs font-normal text-zinc-600">
                      Office Telephone
                    </span>
                    <span className="tabular-nums">
                      {COMPANY_INFO.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded border border-emerald-600 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-950 hover:bg-emerald-100"
                >
                  <MessageIcon className="h-4 w-4 text-emerald-700" />
                  <div>
                    <span className="block text-xs font-normal text-emerald-800">
                      WhatsApp Engineering / Site Team
                    </span>
                    <span className="tabular-nums">
                      {COMPANY_INFO.whatsappDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.salesEmail}`}
                  className="flex items-center gap-3 rounded border border-zinc-300 bg-[#f2f4f4] px-4 py-3 text-sm font-semibold text-zinc-900 hover:border-[#0e3a40]"
                >
                  <MailIcon className="h-4 w-4 text-[#0e3a40]" />
                  <div>
                    <span className="block text-xs font-normal text-zinc-600">
                      Technical Sales Email
                    </span>
                    <span>{COMPANY_INFO.salesEmail}</span>
                  </div>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/rfq"
                  className="rounded bg-[#0f766e] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#115e59]"
                >
                  Submit RFQ with Drawings
                </Link>
                <Link
                  href="/pay"
                  className="rounded border border-zinc-400 bg-white px-4 py-2.5 text-xs font-semibold text-[#0e3a40] hover:bg-zinc-100"
                >
                  Pay Invoice (Curlec)
                </Link>
              </div>
            </div>

            <div className="rounded border border-zinc-300 bg-[#f2f4f4] p-6">
              <h2 className="text-base font-bold text-[#0e3a40]">
                Operating Hours
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-zinc-700">
                {COMPANY_INFO.operatingHours.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Address & Map */}
          <div className="lg:col-span-7">
            <div className="rounded border border-zinc-300 bg-white p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#0e3a40]">
                    Butterworth Workshop &amp; Office
                  </h2>
                  <p className="mt-1 text-sm font-bold text-zinc-900">
                    {COMPANY_INFO.name}
                  </p>
                  <p className="font-mono text-xs text-zinc-600 tabular-nums">
                    SSM Reg: {COMPANY_INFO.ssmNumber}
                  </p>
                  <p className="mt-2 flex items-start gap-2 text-sm text-zinc-700">
                    <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                    <span>{COMPANY_INFO.fullAddress}</span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <CopyAddressButton />
                  <a
                    href={COMPANY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-[2px] bg-[#0e3a40] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#134e4a]"
                  >
                    Google Maps
                  </a>
                  <a
                    href={COMPANY_INFO.wazeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-[2px] bg-[#0f766e] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#115e59]"
                  >
                    Open Waze
                  </a>
                </div>
              </div>

              <div className="mt-5 overflow-hidden rounded border border-zinc-300 bg-[#f2f4f4]">
                <iframe
                  title="North Engineering Works Butterworth Map"
                  src="https://maps.google.com/maps?q=No.%205040,%20Jalan%20Assumption,%20Bagan%20Dalam,%2012000%20Butterworth,%20Pulau%20Pinang&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="h-80 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
