import React from "react";
import Link from "next/link";
import { COMPANY_INFO } from "@/lib/company";
import { BrandLogo } from "./brand-logo";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-[#b45309] bg-[#09282c] text-zinc-200">
      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          {/* Column 1: Corporate Identity */}
          <div>
            <BrandLogo variant="dark-bg" />
            <p className="mt-3 font-mono text-xs text-teal-100/80 tabular-nums">
              SSM Reg: {COMPANY_INFO.ssmNumber}
            </p>
            <address className="mt-3 not-italic text-xs leading-relaxed text-zinc-300">
              {COMPANY_INFO.addressLine1}
              <br />
              {COMPANY_INFO.addressLine2}
            </address>
            <p className="mt-3 text-xs text-zinc-400">
              Mon–Fri: 8:30 AM – 5:30 PM
              <br />
              Sat: 8:30 AM – 1:00 PM
            </p>
          </div>

          {/* Column 2: Products & Services */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Products &amp; Services
            </h2>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link
                  href="/products?category=acoustic"
                  className="text-zinc-300 hover:text-white hover:underline"
                >
                  Acoustic Panels &amp; Noise Control
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=fabrication"
                  className="text-zinc-300 hover:text-white hover:underline"
                >
                  Industrial Enclosures &amp; Fabrication
                </Link>
              </li>
              <li>
                <Link
                  href="/capabilities"
                  className="text-zinc-300 hover:text-white hover:underline"
                >
                  Engineering Capabilities &amp; Track Record
                </Link>
              </li>
              <li>
                <Link
                  href="/rfq"
                  className="text-zinc-300 hover:text-white hover:underline"
                >
                  Request for Quote (RFQ)
                </Link>
              </li>
              <li>
                <Link
                  href="/pay"
                  className="text-[#fbbf24] hover:text-white hover:underline"
                >
                  Invoice / Quotation Settlement (Curlec)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Channels */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Direct Contact
            </h2>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <span className="text-zinc-400">Office Tel: </span>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-zinc-200 hover:text-white hover:underline tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="text-zinc-400">WhatsApp: </span>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5eead4] hover:text-teal-200 hover:underline tabular-nums"
                >
                  {COMPANY_INFO.whatsappDisplay}
                </a>
              </li>
              <li>
                <span className="text-zinc-400">Email: </span>
                <a
                  href={`mailto:${COMPANY_INFO.salesEmail}`}
                  className="text-zinc-200 hover:text-white hover:underline"
                >
                  {COMPANY_INFO.salesEmail}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 hover:text-white underline underline-offset-2"
                >
                  View Butterworth Location on Google Maps
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Compliance & AnglersHub Legal */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Legal &amp; Compliance
            </h2>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-zinc-300 hover:text-white hover:underline"
                >
                  Corporate Privacy Policy
                </Link>
              </li>
            </ul>

            <div className="mt-5 border-t border-teal-900 pt-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Operated App: AnglersHub
              </p>
              <ul className="mt-2 space-y-1.5 text-xs">
                <li>
                  <Link
                    href="/anglershub/privacy-policy"
                    className="text-zinc-300 hover:text-white hover:underline"
                  >
                    AnglersHub Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/anglershub/terms-of-service"
                    className="text-zinc-300 hover:text-white hover:underline"
                  >
                    AnglersHub Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/anglershub/delete-account"
                    className="text-zinc-300 hover:text-white hover:underline"
                  >
                    AnglersHub Account Deletion
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-teal-950 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-zinc-400">
          <p>
            &copy; 2026 {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>
            Serving Pulau Pinang, Northern Corridor &amp; Peninsular Malaysia
          </p>
        </div>
      </div>
    </footer>
  );
}
