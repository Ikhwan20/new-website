"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY_INFO } from "@/lib/company";
import { useQuoteList } from "@/lib/quote-list";
import { BrandLogo } from "./brand-logo";
import { CloseIcon, MenuIcon, MessageIcon, PhoneIcon } from "./icons";

const NAV_LINKS = [
  { label: "Acoustics", href: "/products?category=acoustic", match: "/products" },
  { label: "Fabrication", href: "/products?category=fabrication", match: "" },
  { label: "Capabilities", href: "/capabilities", match: "/capabilities" },
  { label: "Contact", href: "/contact", match: "/contact" },
];

const MOBILE_TRAY_LINKS = [
  { label: "Home", href: "/", matchExact: "/" },
  { label: "All Products", href: "/products", matchExact: "/products" },
  { label: "Acoustics", href: "/products?category=acoustic", matchExact: "" },
  { label: "Fabrication", href: "/products?category=fabrication", matchExact: "" },
  { label: "Capabilities", href: "/capabilities", matchExact: "/capabilities" },
  { label: "Contact", href: "/contact", matchExact: "/contact" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const quoteList = useQuoteList();
  const quoteCount = quoteList.length;

  const isAnglersHubLegal = pathname?.startsWith("/anglershub");

  if (isAnglersHubLegal) {
    return (
      <header className="border-b border-zinc-300 bg-[#f2f4f4] text-zinc-900">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <div>
            <p className="text-sm font-semibold tracking-tight text-[#0e3a40]">
              {COMPANY_INFO.anglersHub.appName} — Legal &amp; Compliance
            </p>
            <p className="text-xs text-zinc-600">
              Operated by {COMPANY_INFO.name} (SSM: {COMPANY_INFO.ssmNumber})
            </p>
          </div>
          <Link
            href="/"
            className="rounded-[2px] border border-zinc-400 bg-white px-3 py-1.5 text-xs font-semibold text-[#0e3a40] hover:bg-zinc-100"
          >
            Corporate Site
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-zinc-300">
      {/* Desktop/Tablet Utility Strip (Hidden on Mobile to save vertical height) */}
      <div className="hidden md:block bg-[#f2f4f4] text-zinc-700 text-xs border-b border-zinc-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] tracking-wide text-zinc-600">
              SSM: {COMPANY_INFO.ssmNumber} &bull; BUTTERWORTH, PENANG
            </span>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-zinc-900 hover:text-[#0f766e] tabular-nums transition-colors"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-[#0e3a40]" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0f766e] hover:underline transition-colors"
            >
              <MessageIcon className="h-3.5 w-3.5" />
              <span>WhatsApp Engineering</span>
            </a>
          </div>
          {/* <div className="flex items-center gap-4">
            <Link
              href="/pay"
              className="font-semibold text-[#b45309] hover:underline transition-colors"
            >
              Invoice Settlement (Curlec)
            </Link>
          </div> */}
        </div>
      </div>

      {/* Main White Navigation Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:py-3.5 sm:px-6">
        <Link
          href="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]"
        >
          <BrandLogo variant="light-bg" />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {NAV_LINKS.map((item) => {
            const active = item.match && pathname?.startsWith(item.match);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`py-1 text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#0e3a40] border-b-2 border-[#0f766e]"
                    : "text-zinc-700 hover:text-[#0e3a40]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <span className="h-5 w-px bg-zinc-300" aria-hidden="true" />

          <Link
            href="/rfq"
            className="rounded-[2px] bg-[#0f766e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#115e59] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e] tabular-nums transition-colors"
          >
            {quoteCount > 0
              ? `Quote Schedule (${quoteCount})`
              : "Request Quote (RFQ)"}
          </Link>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/rfq"
            className="rounded-[2px] bg-[#0f766e] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115e59] tabular-nums"
          >
            {quoteCount > 0 ? `RFQ (${quoteCount})` : "RFQ"}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0e3a40] hover:bg-zinc-100"
          >
            {mobileOpen ? (
              <>
                <CloseIcon className="h-4 w-4" />
                <span>Close</span>
              </>
            ) : (
              <>
                <MenuIcon className="h-4 w-4" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Always-Visible Horizontal Scrollable Quick-Nav Tray (Mobile & Tablet) */}
      <nav
        aria-label="Quick mobile navigation"
        className="border-t border-zinc-200 bg-[#f2f4f4] lg:hidden"
      >
        <div className="flex items-center gap-1 overflow-x-auto px-3 py-1.5 no-scrollbar">
          {MOBILE_TRAY_LINKS.map((item) => {
            const isActive = item.matchExact
              ? pathname === item.matchExact
              : false;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-[2px] px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-[#0e3a40] text-white"
                    : "text-zinc-800 hover:bg-zinc-200/80"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Collapsible Full Menu Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-zinc-300 bg-white px-4 py-3 lg:hidden"
        >
          <ul className="space-y-1">
            <li>
              <Link
                href="/products"
                onClick={() => setMobileOpen(false)}
                className="block rounded-[2px] px-3 py-2.5 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
              >
                All Products Catalogue
              </Link>
            </li>
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-[2px] px-3 py-2.5 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="border-t border-zinc-200 pt-2 mt-2 grid grid-cols-2 gap-2">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-[2px] border border-zinc-300 bg-[#f2f4f4] px-3 py-2.5 text-xs font-semibold text-[#0e3a40] tabular-nums"
              >
                <PhoneIcon className="h-3.5 w-3.5" />
                <span>Call Office</span>
              </a>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-[2px] bg-[#15803d] px-3 py-2.5 text-xs font-semibold text-white"
              >
                <MessageIcon className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </li>
            <li className="pt-1">
              <Link
                href="/rfq"
                onClick={() => setMobileOpen(false)}
                className="block w-full rounded-[2px] bg-[#0f766e] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#115e59] tabular-nums"
              >
                {quoteCount > 0
                  ? `View Quote Schedule (${quoteCount})`
                  : "Request a Quote (RFQ)"}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
