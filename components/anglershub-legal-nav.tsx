"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LEGAL_TABS = [
  { label: "Privacy Policy", href: "/anglershub/privacy-policy" },
  { label: "Terms of Service", href: "/anglershub/terms-of-service" },
  { label: "Delete Account", href: "/anglershub/delete-account" },
];

export function AnglersHubLegalNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="AnglersHub Legal Pages"
      className="flex flex-wrap gap-2 border-b border-zinc-300 pb-4"
    >
      {LEGAL_TABS.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`rounded border px-3 py-1.5 text-xs font-semibold ${
              active
                ? "border-[#0e3a40] bg-[#0e3a40] text-white"
                : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-500"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
