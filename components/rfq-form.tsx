"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PRODUCTS } from "@/lib/products";
import {
  clearQuoteList,
  removeQuoteItem,
  updateQuoteItemField,
  upsertQuoteItem,
  useQuoteList,
} from "@/lib/quote-list";
import { CheckIcon, PlusIcon, TrashIcon, UploadIcon } from "./icons";

const ACCEPTED_EXTENSIONS = ".pdf,.dwg,.dxf,.xlsx,.xls,.jpg,.jpeg,.png,.zip";
const MAX_FILES = 3;
const MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024;

export function RfqForm() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") ?? "";
  const initialSku = searchParams.get("sku") ?? "";

  const quoteItems = useQuoteList();
  const seededFromUrlRef = useRef(false);

  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedAdderSku, setSelectedAdderSku] = useState(PRODUCTS[0].sku);
  const [projectLocation, setProjectLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    referenceId: string;
    itemCount: number;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // If navigated via /rfq?product=...&sku=..., seed the item into the schedule once
  useEffect(() => {
    if (seededFromUrlRef.current) return;
    if (initialSku || initialProduct) {
      seededFromUrlRef.current = true;
      upsertQuoteItem({
        sku: initialSku || "CUSTOM",
        name: initialProduct || initialSku,
      });
    }
  }, [initialProduct, initialSku]);

  const handleAddProductRow = () => {
    if (selectedAdderSku === "CUSTOM") {
      const customSku = `CUSTOM-${quoteItems.length + 1}`;
      upsertQuoteItem({
        sku: customSku,
        name: "Custom Acoustic / Sheet Metal Fabrication",
        quantity: "",
      });
      return;
    }
    const found = PRODUCTS.find((p) => p.sku === selectedAdderSku);
    if (found) {
      upsertQuoteItem({
        sku: found.sku,
        name: found.name,
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const chosen = Array.from(e.target.files ?? []);
    if (chosen.length === 0) return;

    const merged = [...files, ...chosen].slice(0, MAX_FILES);
    if (files.length + chosen.length > MAX_FILES) {
      setFileError(`Maximum ${MAX_FILES} files allowed.`);
    }

    const valid: File[] = [];
    for (const file of merged) {
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setFileError(`"${file.name}" exceeds the 20 MB per-file limit.`);
      } else {
        valid.push(file);
      }
    }
    setFiles(valid);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (
      !companyName.trim() ||
      !contactPerson.trim() ||
      !email.trim() ||
      !phone.trim()
    ) {
      setSubmitError("Please complete all required company and contact fields.");
      return;
    }

    if (quoteItems.length === 0 && !notes.trim()) {
      setSubmitError(
        "Please add at least one product to your Quote Schedule or describe your custom fabrication requirement in Technical Notes."
      );
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("companyName", companyName.trim());
      formData.append("contactPerson", contactPerson.trim());
      formData.append("roleTitle", roleTitle.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("projectLocation", projectLocation.trim());
      formData.append("notes", notes.trim());
      formData.append("quoteItems", JSON.stringify(quoteItems));
      files.forEach((file) => formData.append("attachments", file));

      const res = await fetch("/api/rfq", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Unable to record RFQ request.");
      }

      const submittedCount = quoteItems.length;
      clearQuoteList();
      setSubmittedSummary({
        referenceId: data.referenceId,
        itemCount: submittedCount,
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Failed to submit RFQ."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedSummary) {
    return (
      <div className="border border-emerald-300 bg-emerald-50 p-6">
        <div className="flex items-start gap-3">
          <div className="bg-[#15803d] p-1.5 text-white">
            <CheckIcon className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-zinc-900">
              RFQ Request Logged
            </h2>
            <p className="mt-1 text-sm text-zinc-700">
              Reference ID:{" "}
              <span className="font-mono font-bold text-zinc-900">
                {submittedSummary.referenceId}
              </span>
              {submittedSummary.itemCount > 0 && (
                <span className="ml-2 text-xs text-zinc-600">
                  ({submittedSummary.itemCount} scheduled{" "}
                  {submittedSummary.itemCount === 1 ? "item" : "items"})
                </span>
              )}
            </p>
            <p className="mt-2 text-sm text-zinc-700">
              Thank you, <strong>{contactPerson}</strong> ({companyName}). Your
              request details have been captured. Note: email delivery
              integration will be connected in the next deployment step.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmittedSummary(null);
                  setNotes("");
                  setFiles([]);
                }}
                className="border border-zinc-400 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-100"
              >
                Submit Another RFQ
              </button>
              <Link
                href="/products"
                className="bg-[#0e3a40] px-4 py-2 text-xs font-semibold text-white hover:bg-[#134e4a]"
              >
                Back to Product Catalogue
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-zinc-300 bg-white p-5 sm:p-6 space-y-7"
    >
      {/* 1. Company & Contact Details */}
      <div>
        <h2 className="border-b border-zinc-200 pb-2 text-sm font-bold uppercase tracking-wider text-[#0e3a40]">
          1. Company &amp; Contact Details
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="rfq-company"
              className="block text-xs font-semibold text-zinc-800"
            >
              Company Name <span className="text-red-600">*</span>
            </label>
            <input
              id="rfq-company"
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Syarikat Kejuruteraan M&E Sdn Bhd"
              className="mt-1 w-full border border-zinc-300 px-3 py-2 text-base sm:text-sm text-zinc-900 focus:border-[#0e3a40] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="rfq-contact"
              className="block text-xs font-semibold text-zinc-800"
            >
              Contact Person <span className="text-red-600">*</span>
            </label>
            <input
              id="rfq-contact"
              type="text"
              required
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              placeholder="Full name"
              className="mt-1 w-full border border-zinc-300 px-3 py-2 text-base sm:text-sm text-zinc-900 focus:border-[#0e3a40] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="rfq-role"
              className="block text-xs font-semibold text-zinc-800"
            >
              Role / Title
            </label>
            <input
              id="rfq-role"
              type="text"
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
              placeholder="e.g. Project Engineer / Procurement"
              className="mt-1 w-full border border-zinc-300 px-3 py-2 text-base sm:text-sm text-zinc-900 focus:border-[#0e3a40] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="rfq-email"
              className="block text-xs font-semibold text-zinc-800"
            >
              Work Email <span className="text-red-600">*</span>
            </label>
            <input
              id="rfq-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com.my"
              className="mt-1 w-full border border-zinc-300 px-3 py-2 text-base sm:text-sm text-zinc-900 focus:border-[#0e3a40] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="rfq-phone"
              className="block text-xs font-semibold text-zinc-800"
            >
              Phone / WhatsApp <span className="text-red-600">*</span>
            </label>
            <input
              id="rfq-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+6012-XXX XXXX"
              className="mt-1 w-full border border-zinc-300 px-3 py-2 text-base sm:text-sm text-zinc-900 tabular-nums focus:border-[#0e3a40] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* 2. Multi-Item Quote Schedule */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-200 pb-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#0e3a40]">
            2. Product &amp; Quantity Schedule ({quoteItems.length})
          </h2>
          {quoteItems.length > 0 && (
            <button
              type="button"
              onClick={clearQuoteList}
              className="text-xs font-semibold text-zinc-600 hover:text-[#0f766e] hover:underline"
            >
              Clear All Items
            </button>
          )}
        </div>

        {/* Add Product Selector */}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <select
            aria-label="Select product to add to quote schedule"
            value={selectedAdderSku}
            onChange={(e) => setSelectedAdderSku(e.target.value)}
            className="flex-1 border border-zinc-300 bg-[#f2f4f4] px-3 py-2 text-base sm:text-sm text-zinc-900 focus:border-[#0e3a40] focus:outline-none"
          >
            {PRODUCTS.map((p) => (
              <option key={p.sku} value={p.sku}>
                [{p.sku}] {p.name}
              </option>
            ))}
            <option value="CUSTOM">
              [CUSTOM] Custom Acoustic / Sheet Metal Fabrication
            </option>
          </select>
          <button
            type="button"
            onClick={handleAddProductRow}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 border border-[#0e3a40] bg-[#0e3a40] px-4 py-2.5 sm:py-2 text-xs font-semibold text-white hover:bg-[#134e4a]"
          >
            <PlusIcon className="h-3.5 w-3.5" />
            <span>Add to Schedule</span>
          </button>
        </div>

        {/* Schedule Rows */}
        {quoteItems.length === 0 ? (
          <div className="mt-3 border border-dashed border-zinc-300 bg-[#f2f4f4] p-4 text-xs text-zinc-600">
            No products added to your schedule yet. Select a product above,{" "}
            <Link
              href="/products"
              className="font-semibold text-[#0e3a40] underline"
            >
              browse the catalogue
            </Link>
            , or describe your custom fabrication scope in Technical Notes
            below.
          </div>
        ) : (
          <div className="mt-3 divide-y divide-zinc-300 border border-zinc-300">
            {quoteItems.map((item) => (
              <div
                key={item.sku}
                className="bg-white p-3.5 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-5">
                  <span className="inline-block bg-[#f2f4f4] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#0e3a40] tabular-nums">
                    {item.sku}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-zinc-900">
                    {item.name}
                  </p>
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor={`qty-${item.sku}`}
                    className="block text-[11px] font-semibold text-zinc-600"
                  >
                    Quantity / Area
                  </label>
                  <input
                    id={`qty-${item.sku}`}
                    type="text"
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuoteItemField(item.sku, "quantity", e.target.value)
                    }
                    placeholder="e.g. 40 panels / 30 m²"
                    className="mt-0.5 w-full border border-zinc-300 px-2.5 py-2 sm:py-1.5 font-mono text-base sm:text-xs text-zinc-900 focus:border-[#0e3a40] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor={`notes-${item.sku}`}
                    className="block text-[11px] font-semibold text-zinc-600"
                  >
                    Line Spec / RAL / Size
                  </label>
                  <input
                    id={`notes-${item.sku}`}
                    type="text"
                    value={item.notes ?? ""}
                    onChange={(e) =>
                      updateQuoteItemField(item.sku, "notes", e.target.value)
                    }
                    placeholder="e.g. 50mm, RAL 7035"
                    className="mt-0.5 w-full border border-zinc-300 px-2.5 py-2 sm:py-1.5 text-base sm:text-xs text-zinc-900 focus:border-[#0e3a40] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeQuoteItem(item.sku)}
                    aria-label={`Remove ${item.name}`}
                    className="inline-flex items-center gap-1 border border-zinc-300 p-1.5 text-xs text-zinc-600 hover:border-[#0f766e] hover:text-[#0f766e]"
                  >
                    <TrashIcon className="h-4 w-4" />
                    <span className="sm:hidden">Remove</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Project Location & General Notes */}
        <div className="mt-4 grid grid-cols-1 gap-4">
          <div>
            <label
              htmlFor="rfq-location"
              className="block text-xs font-semibold text-zinc-800"
            >
              Project Site Location
            </label>
            <input
              id="rfq-location"
              type="text"
              value={projectLocation}
              onChange={(e) => setProjectLocation(e.target.value)}
              placeholder="e.g. Batu Kawan Industrial Park, Pulau Pinang"
              className="mt-1 w-full border border-zinc-300 px-3 py-2 text-base sm:text-sm text-zinc-900 focus:border-[#0e3a40] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="rfq-notes"
              className="block text-xs font-semibold text-zinc-800"
            >
              Project Notes / Target Noise Reduction / Delivery Timeline
            </label>
            <textarea
              id="rfq-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Include generator kVA rating, dB(A) boundary targets, installation requirements, or tender closing date."
              className="mt-1 w-full border border-zinc-300 px-3 py-2 text-base sm:text-sm text-zinc-900 focus:border-[#0e3a40] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* 3. Drawings & Spec Attachments */}
      <div>
        <h2 className="border-b border-zinc-200 pb-2 text-sm font-bold uppercase tracking-wider text-[#0e3a40]">
          3. Drawings &amp; Spec Attachments (Optional)
        </h2>
        <div className="mt-3">
          <label
            htmlFor="rfq-files"
            className="flex cursor-pointer flex-col items-center justify-center border border-dashed border-zinc-400 bg-[#f2f4f4] px-4 py-6 text-center hover:border-[#0e3a40]"
          >
            <UploadIcon className="h-6 w-6 text-[#0e3a40]" />
            <span className="mt-2 text-sm font-semibold text-zinc-800">
              Click to attach PDF, DWG, DXF, Excel BQ, or site photos
            </span>
            <span className="mt-1 text-xs text-zinc-600">
              Up to {MAX_FILES} files, max 20 MB per file
            </span>
            <input
              ref={fileInputRef}
              id="rfq-files"
              type="file"
              multiple
              accept={ACCEPTED_EXTENSIONS}
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>

          {fileError && (
            <p className="mt-2 text-xs font-medium text-red-600">
              {fileError}
            </p>
          )}

          {files.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {files.map((file, idx) => (
                <li
                  key={`${file.name}-${idx}`}
                  className="flex items-center justify-between border border-zinc-300 bg-[#f2f4f4] px-3 py-2 text-xs"
                >
                  <span className="truncate font-medium text-zinc-800">
                    {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFile(idx)}
                    className="ml-3 font-semibold text-[#0f766e] hover:underline"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {submitError && (
        <div className="border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
          {submitError}
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white hover:bg-[#115e59] disabled:opacity-60 sm:w-auto"
        >
          {submitting ? "Submitting RFQ..." : "Submit Quote Request"}
        </button>
      </div>
    </form>
  );
}
