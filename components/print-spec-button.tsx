"use client";

import React from "react";
import { PrinterIcon } from "./icons";

export function PrintSpecButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center gap-2 border border-zinc-400 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 active:scale-[0.98] transition-all duration-150"
    >
      <PrinterIcon className="h-4 w-4" />
      <span>Print Spec Sheet</span>
    </button>
  );
}
