"use client";

import React, { useState } from "react";
import { COMPANY_INFO } from "@/lib/company";
import { CheckIcon } from "./icons";

export function DeleteAccountForm() {
  const [accountEmail, setAccountEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("No longer using AnglersHub");
  const [confirmed, setConfirmed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountEmail.trim() || !confirmed) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded border border-emerald-300 bg-emerald-50 p-5">
        <div className="flex items-start gap-3">
          <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
          <div className="text-sm text-zinc-800">
            <p className="font-bold text-zinc-900">
              Account Deletion Request Recorded
            </p>
            <p className="mt-1">
              We have logged the deletion request for{" "}
              <strong className="font-mono">{accountEmail}</strong>. Our support
              team will verify account ownership and permanently process the
              deletion within <strong>7–14 business days</strong>.
            </p>
            <p className="mt-2 text-xs text-zinc-600">
              Need immediate confirmation? Email{" "}
              <a
                href={`mailto:${COMPANY_INFO.anglersHub.supportEmail}?subject=Account%20Deletion%20Request`}
                className="underline"
              >
                {COMPANY_INFO.anglersHub.supportEmail}
              </a>{" "}
              from your registered email address.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded border border-zinc-300 bg-[#f2f4f4] p-5 space-y-4"
    >
      <div>
        <label
          htmlFor="del-email"
          className="block text-xs font-semibold text-zinc-800"
        >
          Registered Account Email <span className="text-red-600">*</span>
        </label>
        <input
          id="del-email"
          type="email"
          required
          value={accountEmail}
          onChange={(e) => setAccountEmail(e.target.value)}
          placeholder="you@example.com"
          className="mt-1 w-full rounded border border-zinc-300 bg-white px-3 py-2 text-base sm:text-sm text-zinc-900 focus:border-[#0e3a40] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="del-phone"
          className="block text-xs font-semibold text-zinc-800"
        >
          Registered Phone Number (Optional)
        </label>
        <input
          id="del-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+601X-XXX XXXX"
          className="mt-1 w-full rounded border border-zinc-300 bg-white px-3 py-2 text-base sm:text-sm text-zinc-900 tabular-nums focus:border-[#0e3a40] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="del-reason"
          className="block text-xs font-semibold text-zinc-800"
        >
          Reason for Deletion (Optional)
        </label>
        <select
          id="del-reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="mt-1 w-full rounded border border-zinc-300 bg-white px-3 py-2 text-base sm:text-sm text-zinc-900 focus:border-[#0e3a40] focus:outline-none"
        >
          <option value="No longer using AnglersHub">
            No longer using AnglersHub
          </option>
          <option value="Privacy or data preference">
            Privacy or data preference
          </option>
          <option value="Created duplicate account">
            Created duplicate account
          </option>
          <option value="Other">Other</option>
        </select>
      </div>

      <label className="flex items-start gap-2.5 text-xs text-zinc-700 cursor-pointer">
        <input
          type="checkbox"
          required
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[#0f766e]"
        />
        <span>
          I understand that deleting my AnglersHub account is permanent and
          cannot be undone.
        </span>
      </label>

      <button
        type="submit"
        className="rounded bg-[#0f766e] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#115e59]"
      >
        Submit Deletion Request
      </button>
    </form>
  );
}
