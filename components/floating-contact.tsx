"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { COMPANY_INFO } from "@/lib/company";
import { MailIcon, WhatsAppIcon } from "./icons";

export function FloatingContact() {
  const pathname = usePathname();

  if (pathname?.startsWith("/anglershub")) {
    return null;
  }

  const isProductDetail =
    pathname?.startsWith("/products/") && pathname !== "/products";

  return (
    <div
      aria-label="Quick contact channels"
      className={`no-print fixed right-4 z-30 flex flex-col gap-2 ${
        isProductDetail ? "bottom-20 md:bottom-5" : "bottom-4 md:bottom-5"
      }`}
    >
      <a
        href={COMPANY_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with North Engineering Works"
        title="WhatsApp Engineering"
        className="group relative flex h-11 items-center justify-center gap-2 rounded-[2px] border border-emerald-800 bg-[#15803d] px-3 text-white shadow-md hover:bg-emerald-800 active:scale-[0.97] transition-all duration-150"
      >
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-200 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-200" />
        </span>
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="hidden md:inline text-xs font-semibold">WhatsApp</span>
      </a>
      <a
        href={`mailto:${COMPANY_INFO.salesEmail}?subject=Product%20%2F%20Quotation%20Enquiry`}
        aria-label="Email North Engineering Works sales team"
        title={`Email ${COMPANY_INFO.salesEmail}`}
        className="group flex h-11 items-center justify-center gap-2 rounded-[2px] border border-[#09282c] bg-[#0e3a40] px-3 text-white shadow-md hover:bg-[#134e4a] active:scale-[0.97] transition-all duration-150"
      >
        <MailIcon className="h-5 w-5 shrink-0" />
        <span className="hidden md:inline text-xs font-semibold">Email</span>
      </a>
    </div>
  );
}
