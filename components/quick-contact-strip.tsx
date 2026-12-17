import React from "react";
import Link from "next/link";
import { COMPANY_INFO } from "@/lib/company";
import { MapPinIcon, MessageIcon, PhoneIcon } from "./icons";

export function QuickContactStrip() {
  return (
    <section className="no-print border-t border-zinc-200 bg-[#f5f6f7] text-zinc-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-zinc-900">
              Need technical pricing or a datasheet for your tender?
            </h2>
            <p className="mt-2 flex items-start gap-2 text-sm text-zinc-600">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
              <span>{COMPANY_INFO.fullAddress}</span>
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 hover:border-zinc-500 hover:bg-zinc-50 tabular-nums transition-colors"
            >
              <PhoneIcon className="h-4 w-4 text-[#0e3a40]" />
              <span>Call {COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 hover:border-[#0f766e] hover:text-[#0f766e] transition-colors"
            >
              <MessageIcon className="h-4 w-4 text-[#15803d]" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/rfq"
              className="inline-flex items-center justify-center rounded-[2px] bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#115e59] active:scale-[0.98] transition-all duration-150"
            >
              Submit RFQ
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
