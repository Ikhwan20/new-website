"use client";

import React, { useState } from "react";
import { COMPANY_INFO } from "@/lib/company";
import { CheckIcon, ShieldIcon } from "./icons";

export function CurlecPayForm() {
  const [referenceNo, setReferenceNo] = useState("");
  const [payerName, setPayerName] = useState("");
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"fpx" | "card">("fpx");
  const [error, setError] = useState<string | null>(null);
  const [previewOrder, setPreviewOrder] = useState<{
    referenceNo: string;
    payerName: string;
    email: string;
    amountFormatted: string;
    paymentMethod: "fpx" | "card";
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsedAmount = Number.parseFloat(amount);
    if (!referenceNo.trim() || !payerName.trim() || !email.trim()) {
      setError("Please fill in the Invoice/Quotation number, payer name, and email.");
      return;
    }
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError("Please enter a valid payment amount in MYR.");
      return;
    }

    setPreviewOrder({
      referenceNo: referenceNo.trim().toUpperCase(),
      payerName: payerName.trim(),
      email: email.trim(),
      amountFormatted: parsedAmount.toLocaleString("en-MY", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
      paymentMethod,
    });
  };

  if (previewOrder) {
    return (
      <div className="rounded border border-zinc-300 bg-white p-6 space-y-5">
        <div className="flex items-start gap-3 rounded border border-emerald-300 bg-emerald-50 p-4">
          <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
          <div>
            <h2 className="text-base font-bold text-zinc-900">
              Curlec Payment Session Prepared (Sandbox Stub)
            </h2>
            <p className="mt-1 text-xs text-zinc-700">
              In production, submitting this form initiates a Curlec Checkout /
              Payment Link redirect under{" "}
              <strong>{COMPANY_INFO.name}</strong> (SSM:{" "}
              {COMPANY_INFO.ssmNumber}).
            </p>
          </div>
        </div>

        <dl className="divide-y divide-zinc-200 rounded border border-zinc-200 bg-[#f2f4f4] px-4 text-sm">
          <div className="flex justify-between py-2.5">
            <dt className="text-zinc-600">Invoice / Quote Ref</dt>
            <dd className="font-mono font-bold text-zinc-900">
              {previewOrder.referenceNo}
            </dd>
          </div>
          <div className="flex justify-between py-2.5">
            <dt className="text-zinc-600">Company / Payer</dt>
            <dd className="font-semibold text-zinc-900">
              {previewOrder.payerName}
            </dd>
          </div>
          <div className="flex justify-between py-2.5">
            <dt className="text-zinc-600">Receipt Email</dt>
            <dd className="text-zinc-900">{previewOrder.email}</dd>
          </div>
          <div className="flex justify-between py-2.5">
            <dt className="text-zinc-600">Selected Channel</dt>
            <dd className="font-semibold text-zinc-900">
              {previewOrder.paymentMethod === "fpx"
                ? "Curlec FPX Online Banking"
                : "Credit / Debit Card (Curlec)"}
            </dd>
          </div>
          <div className="flex justify-between py-3">
            <dt className="font-bold text-zinc-900">Total Payable</dt>
            <dd className="font-mono text-base font-bold text-[#0e3a40] tabular-nums">
              RM {previewOrder.amountFormatted}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setPreviewOrder(null)}
            className="rounded border border-zinc-400 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-100"
          >
            Edit Payment Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded border border-zinc-300 bg-white p-6 space-y-5"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="pay-ref"
            className="block text-xs font-semibold text-zinc-800"
          >
            Invoice / Quotation Number <span className="text-red-600">*</span>
          </label>
          <input
            id="pay-ref"
            type="text"
            required
            value={referenceNo}
            onChange={(e) => setReferenceNo(e.target.value)}
            placeholder="e.g. INV-2026-008 or QT-2026-014"
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 font-mono text-base sm:text-sm text-zinc-900 uppercase focus:border-[#0e3a40] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="pay-amount"
            className="block text-xs font-semibold text-zinc-800"
          >
            Settlement Amount (MYR) <span className="text-red-600">*</span>
          </label>
          <div className="relative mt-1">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-sm font-semibold text-zinc-600">
              RM
            </span>
            <input
              id="pay-amount"
              type="number"
              step="0.01"
              min="1"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full rounded border border-zinc-300 py-2 pl-11 pr-3 font-mono text-base sm:text-sm text-zinc-900 tabular-nums focus:border-[#0e3a40] focus:outline-none"
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="pay-name"
            className="block text-xs font-semibold text-zinc-800"
          >
            Company / Payer Name <span className="text-red-600">*</span>
          </label>
          <input
            id="pay-name"
            type="text"
            required
            value={payerName}
            onChange={(e) => setPayerName(e.target.value)}
            placeholder="Registered company or authorised payer name"
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-base sm:text-sm text-zinc-900 focus:border-[#0e3a40] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="pay-email"
            className="block text-xs font-semibold text-zinc-800"
          >
            Email for Payment Receipt <span className="text-red-600">*</span>
          </label>
          <input
            id="pay-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="accounts@company.com.my"
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-base sm:text-sm text-zinc-900 focus:border-[#0e3a40] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <span className="block text-xs font-semibold text-zinc-800">
          Payment Channel (via Curlec)
        </span>
        <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label
            className={`flex cursor-pointer items-center gap-2.5 rounded border px-4 py-3 text-sm ${
              paymentMethod === "fpx"
                ? "border-[#0e3a40] bg-[#f2f4f4] font-semibold text-[#0e3a40]"
                : "border-zinc-300 bg-white text-zinc-700"
            }`}
          >
            <input
              type="radio"
              name="paymentMethod"
              checked={paymentMethod === "fpx"}
              onChange={() => setPaymentMethod("fpx")}
              className="accent-[#0e3a40]"
            />
            <span>FPX Online Banking (B2B / Retail)</span>
          </label>

          <label
            className={`flex cursor-pointer items-center gap-2.5 rounded border px-4 py-3 text-sm ${
              paymentMethod === "card"
                ? "border-[#0e3a40] bg-[#f2f4f4] font-semibold text-[#0e3a40]"
                : "border-zinc-300 bg-white text-zinc-700"
            }`}
          >
            <input
              type="radio"
              name="paymentMethod"
              checked={paymentMethod === "card"}
              onChange={() => setPaymentMethod("card")}
              className="accent-[#0e3a40]"
            />
            <span>Credit / Debit Card</span>
          </label>
        </div>
      </div>

      {error && (
        <div className="rounded-[2px] border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-3 border-t border-zinc-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-1.5 text-xs text-zinc-600">
          <ShieldIcon className="h-4 w-4 text-[#0f766e]" />
          <span>Statement descriptor: NORTH ENGINEERING</span>
        </p>
        <button
          type="submit"
          className="rounded-[2px] bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white hover:bg-[#115e59]"
        >
          Proceed to Secure Payment (Curlec)
        </button>
      </div>
    </form>
  );
}
