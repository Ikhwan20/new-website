import React from "react";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/company";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata: Metadata = {
  title: "Corporate Privacy Policy",
  description:
    "Privacy Policy for North Engineering Works corporate website and B2B quotation enquiries.",
};

export default function CorporatePrivacyPage() {
  return (
    <div className="bg-white">
      <div className="border-b border-zinc-300 bg-[#f2f4f4]">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Corporate Privacy Policy" },
            ]}
          />
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Corporate Privacy Policy
          </h1>
          <p className="mt-1 text-xs text-zinc-600">
            {COMPANY_INFO.name} (SSM: {COMPANY_INFO.ssmNumber})
          </p>
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 space-y-8 text-sm leading-relaxed text-zinc-700">
        <section>
          <h2 className="text-lg font-bold text-[#0e3a40]">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you submit a Request for Quote (RFQ), technical enquiry, or
            invoice settlement form on this website, {COMPANY_INFO.name}{" "}
            collects business contact information including your company name,
            contact person name, job title, work email address, telephone/WhatsApp
            number, project location, and attached technical drawings or
            specifications.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0e3a40]">
            2. How We Use Information
          </h2>
          <ul className="mt-2 list-disc pl-5 space-y-1.5">
            <li>
              To prepare engineering quotations, shop drawings, and technical
              proposals requested by you.
            </li>
            <li>
              To coordinate product delivery, site measurements, and project
              support.
            </li>
            <li>
              To process and issue receipts for quotation or invoice settlements
              via Curlec.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0e3a40]">
            3. Confidentiality of Drawings &amp; Specifications
          </h2>
          <p className="mt-2">
            CAD files, PDFs, Bills of Quantities, and site photographs submitted
            through our RFQ workflow are treated as confidential commercial
            documents and are used strictly for evaluating and fulfilling your
            project quotation.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0e3a40]">
            4. Contact &amp; Data Inquiries
          </h2>
          <p className="mt-2">
            For any PDPA or data access requests relating to {COMPANY_INFO.name},
            contact us at{" "}
            <a
              href={`mailto:${COMPANY_INFO.salesEmail}`}
              className="font-semibold text-[#0e3a40] underline"
            >
              {COMPANY_INFO.salesEmail}
            </a>{" "}
            or write to {COMPANY_INFO.fullAddress}.
          </p>
        </section>
      </article>
    </div>
  );
}
