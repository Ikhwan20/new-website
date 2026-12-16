"use client";

import React, { useState } from "react";
import { COMPANY_INFO } from "@/lib/company";
import { CheckIcon, CopyIcon } from "./icons";

export function CopyAddressButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center justify-center gap-1.5 rounded-[2px] border border-zinc-400 bg-white px-3 py-2 text-xs font-semibold text-[#0e3a40] hover:bg-zinc-100 active:scale-[0.98] transition-all duration-150"
    >
      {copied ? (
        <>
          <CheckIcon className="h-3.5 w-3.5 text-[#15803d]" />
          <span className="text-[#15803d]">Address Copied</span>
        </>
      ) : (
        <>
          <CopyIcon className="h-3.5 w-3.5" />
          <span>Copy Address</span>
        </>
      )}
    </button>
  );
}
