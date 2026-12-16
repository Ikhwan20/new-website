"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { CalculatorConfig } from "@/lib/products";
import { upsertQuoteItem } from "@/lib/quote-list";
import { CalculatorIcon, CheckIcon, ChevronDownIcon } from "./icons";

interface AreaCalculatorProps {
  sku: string;
  productName: string;
  config: CalculatorConfig;
}

export function AreaCalculator({
  sku,
  productName,
  config,
}: AreaCalculatorProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [widthM, setWidthM] = useState("10");
  const [heightM, setHeightM] = useState("4");
  const [deductionSqm, setDeductionSqm] = useState("0");
  const [wastagePct, setWastagePct] = useState(String(config.defaultWastagePct));
  const [addedFeedback, setAddedFeedback] = useState(false);

  const w = Math.max(0, Number.parseFloat(widthM) || 0);
  const h = Math.max(0, Number.parseFloat(heightM) || 0);
  const ded = Math.max(0, Number.parseFloat(deductionSqm) || 0);
  const waste = Math.max(0, Number.parseFloat(wastagePct) || 0);

  const grossArea = w * h;
  const netArea = Math.max(0, grossArea - ded);
  const adjustedArea = netArea * (1 + waste / 100);
  const rawUnits =
    adjustedArea > 0 ? Math.ceil(adjustedArea / config.unitCoverageSqm) : 0;
  const estimatedWeightKg = Math.round(rawUnits * config.approxUnitWeightKg);

  const unitLabel = rawUnits === 1 ? config.unitSingular : config.unitPlural;
  const formattedQty =
    config.unitCoverageSqm === 1
      ? `${adjustedArea.toFixed(1)} ${config.unitPlural} (${w}m × ${h}m)`
      : `${rawUnits} ${unitLabel} (${netArea.toFixed(1)} m² net)`;

  const handleAddEstimate = () => {
    if (netArea <= 0) return;
    upsertQuoteItem({
      sku,
      name: productName,
      quantity: formattedQty,
      notes: `Estimated from ${w}m × ${h}m (deduction ${ded} m², +${waste}% allowance)`,
    });
    setAddedFeedback(true);
  };

  return (
    <section
      aria-labelledby="area-calc-heading"
      className="no-print border border-zinc-300 bg-[#f2f4f4] p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 sm:border-b sm:border-zinc-300 sm:pb-3">
        <div className="flex items-center gap-2">
          <CalculatorIcon className="h-5 w-5 text-[#0e3a40] shrink-0" />
          <h2
            id="area-calc-heading"
            className="text-sm sm:text-base font-bold text-[#0e3a40]"
          >
            {config.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="inline-flex items-center gap-1 border border-zinc-400 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0e3a40] sm:hidden"
        >
          <span>{mobileOpen ? "Hide" : "Calculate Qty"}</span>
          <ChevronDownIcon
            className={`h-3.5 w-3.5 transition-transform ${
              mobileOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        <span className="hidden sm:inline font-mono text-[11px] font-semibold text-zinc-600">
          {config.helperNote}
        </span>
      </div>

      <div className={`${mobileOpen ? "block mt-3 pt-3 border-t border-zinc-300" : "hidden sm:block"}`}>
        <p className="mb-3 font-mono text-[11px] font-semibold text-zinc-600 sm:hidden">
          {config.helperNote}
        </p>

        <div className="mt-0 sm:mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <div>
            <label
              htmlFor="calc-width"
              className="block text-xs font-semibold text-zinc-800"
            >
              {config.widthLabel}
            </label>
            <input
              id="calc-width"
              type="number"
              min="0"
              step="0.1"
              value={widthM}
              onChange={(e) => {
                setWidthM(e.target.value);
                setAddedFeedback(false);
              }}
              className="mt-1 w-full border border-zinc-300 bg-white px-3 py-2 font-mono text-base sm:text-sm text-zinc-900 tabular-nums focus:border-[#0e3a40] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="calc-height"
              className="block text-xs font-semibold text-zinc-800"
            >
              {config.heightLabel}
            </label>
            <input
              id="calc-height"
              type="number"
              min="0"
              step="0.1"
              value={heightM}
              onChange={(e) => {
                setHeightM(e.target.value);
                setAddedFeedback(false);
              }}
              className="mt-1 w-full border border-zinc-300 bg-white px-3 py-2 font-mono text-base sm:text-sm text-zinc-900 tabular-nums focus:border-[#0e3a40] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="calc-deduction"
              className="block text-xs font-semibold text-zinc-800"
            >
              Openings Deduction (m&sup2;)
            </label>
            <input
              id="calc-deduction"
              type="number"
              min="0"
              step="0.5"
              value={deductionSqm}
              onChange={(e) => {
                setDeductionSqm(e.target.value);
                setAddedFeedback(false);
              }}
              className="mt-1 w-full border border-zinc-300 bg-white px-3 py-2 font-mono text-base sm:text-sm text-zinc-900 tabular-nums focus:border-[#0e3a40] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="calc-wastage"
              className="block text-xs font-semibold text-zinc-800"
            >
              Wastage Allowance (%)
            </label>
            <select
              id="calc-wastage"
              value={wastagePct}
              onChange={(e) => {
                setWastagePct(e.target.value);
                setAddedFeedback(false);
              }}
              className="mt-1 w-full border border-zinc-300 bg-white px-3 py-2 font-mono text-base sm:text-sm text-zinc-900 focus:border-[#0e3a40] focus:outline-none"
            >
              <option value="0">0% (Exact / Opening)</option>
              <option value="5">5% (Standard)</option>
              <option value="10">10% (Complex Cuts)</option>
            </select>
          </div>
        </div>

        {/* Results Ledger */}
        <div className="mt-4 grid grid-cols-2 gap-px border border-zinc-300 bg-zinc-300 sm:grid-cols-3">
          <div className="bg-white px-3.5 py-3 sm:px-4">
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Net Coverage Area
            </p>
            <p className="mt-0.5 font-mono text-base sm:text-lg font-bold text-zinc-900 tabular-nums">
              {netArea.toFixed(1)} m&sup2;
            </p>
          </div>
          <div className="bg-white px-3.5 py-3 sm:px-4">
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Approx. Weight [Est.]
            </p>
            <p className="mt-0.5 font-mono text-base sm:text-lg font-bold text-zinc-900 tabular-nums">
              ~{estimatedWeightKg.toLocaleString("en-MY")} kg
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1 bg-white px-3.5 py-3 sm:px-4">
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Estimated Quantity
            </p>
            <p className="mt-0.5 font-mono text-base sm:text-lg font-bold text-[#0f766e] tabular-nums">
              {config.unitCoverageSqm === 1
                ? `${adjustedArea.toFixed(1)} m²`
                : `${rawUnits} ${unitLabel}`}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-600">
            Estimate only — final module layout confirmed on CAD shop drawings.
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
            <button
              type="button"
              disabled={netArea <= 0}
              onClick={handleAddEstimate}
              className="w-full sm:w-auto bg-[#0e3a40] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#134e4a] disabled:opacity-50"
            >
              Add Estimated Qty to Quote List
            </button>
            {addedFeedback && (
              <Link
                href="/rfq"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803d] hover:underline"
              >
                <CheckIcon className="h-3.5 w-3.5" />
                <span>Added — Open RFQ Schedule &rarr;</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
