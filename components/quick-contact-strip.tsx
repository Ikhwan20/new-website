import React from "react";
import Link from "next/link";
import { COMPANY_INFO } from "@/lib/company";
import { MapPinIcon, MessageIcon, PhoneIcon } from "./icons";

export function QuickContactStrip() {
  return (
    <section className="no-print border-t border-zinc-300 bg-[#0e3a40] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Need technical pricing or a datasheet for your project tender?
            </h2>
            <p className="mt-2 flex items-start gap-2 text-sm text-teal-100">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#5eead4]" />
              <span>{COMPANY_INFO.fullAddress}</span>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-white bg-white px-4 py-2.5 text-sm font-semibold text-[#0e3a40] hover:bg-zinc-100 tabular-nums"
            >
              <PhoneIcon className="h-4 w-4 text-[#0e3a40]" />
              <span>Call {COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-teal-400 bg-[#0f766e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115e59]"
            >
              <MessageIcon className="h-4 w-4" />
              <span>WhatsApp Engineering</span>
            </a>
            <Link
              href="/rfq"
              className="inline-flex items-center justify-center rounded-[2px] bg-[#b45309] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#92400e]"
            >
              Submit RFQ
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
