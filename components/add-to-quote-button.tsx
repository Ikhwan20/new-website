"use client";

import React from "react";
import Link from "next/link";
import {
  removeQuoteItem,
  upsertQuoteItem,
  useQuoteList,
} from "@/lib/quote-list";
import { CheckIcon, PlusIcon } from "./icons";

interface AddToQuoteButtonProps {
  sku: string;
  name: string;
  variant?: "compact" | "full";
}

export function AddToQuoteButton({
  sku,
  name,
  variant = "compact",
}: AddToQuoteButtonProps) {
  const quoteList = useQuoteList();
  const inList = quoteList.some((item) => item.sku === sku);

  const handleToggle = () => {
    if (inList) {
      removeQuoteItem(sku);
    } else {
      upsertQuoteItem({ sku, name });
    }
  };

  if (variant === "full") {
    return (
      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={handleToggle}
          className={`flex-1 inline-flex items-center justify-center gap-2 border px-4 py-2.5 text-sm font-semibold transition-colors ${
            inList
              ? "border-[#15803d] bg-emerald-50 text-[#15803d] hover:bg-emerald-100"
              : "border-[#0e3a40] bg-white text-[#0e3a40] hover:bg-zinc-100"
          }`}
        >
          {inList ? (
            <>
              <CheckIcon className="h-4 w-4" />
              <span>In Quote List (Click to Remove)</span>
            </>
          ) : (
            <>
              <PlusIcon className="h-4 w-4" />
              <span>Add to Quote List</span>
            </>
          )}
        </button>
        {inList && (
          <Link
            href="/rfq"
            className="inline-flex items-center justify-center bg-[#0f766e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115e59] tabular-nums"
          >
            View Schedule ({quoteList.length}) &rarr;
          </Link>
        )}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      title={inList ? "Remove from Quote List" : "Add to multi-item Quote List"}
      className={`inline-flex items-center justify-center gap-1 border px-2 py-1 text-[11px] font-semibold transition-colors ${
        inList
          ? "border-[#15803d] bg-emerald-50 text-[#15803d] hover:bg-emerald-100"
          : "border-zinc-300 bg-[#f2f4f4] text-[#0e3a40] hover:border-[#0e3a40] hover:bg-zinc-200"
      }`}
    >
      {inList ? (
        <>
          <CheckIcon className="h-3 w-3" />
          <span>Quoted</span>
        </>
      ) : (
        <>
          <PlusIcon className="h-3 w-3" />
          <span>Quote</span>
        </>
      )}
    </button>
  );
}
