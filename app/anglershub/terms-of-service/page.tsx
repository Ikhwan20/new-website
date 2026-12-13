import React from "react";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/company";
import { AnglersHubLegalNav } from "@/components/anglershub-legal-nav";

export const metadata: Metadata = {
  title: "AnglersHub Terms of Service",
  description:
    "Terms and Conditions for the AnglersHub mobile and web application, owned and operated by North Engineering Works.",
};

export default function AnglersHubTermsPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-6">
        <AnglersHubLegalNav />

        <header className="border-b border-zinc-200 pb-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-600">
            Last Updated: {COMPANY_INFO.anglersHub.lastUpdated}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Terms &amp; Conditions — AnglersHub
          </h1>
          <p className="mt-2 text-xs text-zinc-600">
            Owned and operated by {COMPANY_INFO.name} (SSM:{" "}
            {COMPANY_INFO.ssmNumber})
          </p>
        </header>

        <article className="space-y-6 text-sm leading-relaxed text-zinc-800">
          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing and using Anglers Hub, which is owned and operated by{" "}
              {COMPANY_INFO.name}, you agree to be bound by these Terms and
              Conditions. Our platform is designed to connect fishing
              enthusiasts (&ldquo;Anglers&rdquo;) with service providers
              (&ldquo;Owners&rdquo;). If you do not agree to these terms, please
              refrain from using our services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">
              2. User Roles &amp; Responsibilities
            </h2>
            <p className="mt-2">Our community consists of two primary roles:</p>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>
                <strong>Anglers (Renters):</strong> Users who discover and book
                fishing spots, charters, or guides. You are responsible for
                following local safety guidelines and respecting the
                Owner&apos;s property.
              </li>
              <li>
                <strong>Owners (Hosts):</strong> Users who list their services
                or spots. You are responsible for the accuracy of your listings
                and the safety of the services provided.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">
              3. Booking &amp; Financial Policy
            </h2>
            <p className="mt-2">
              To ensure a fair marketplace for everyone, we implement the
              following payment structure:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>
                <strong>Service Fee:</strong> A non-refundable 2% platform fee
                is applied to every booking to maintain and secure the service.
              </li>
              <li>
                <strong>Deposit:</strong> A 50% deposit is required via our
                secure payment gateway to confirm your slot.
              </li>
              <li>
                <strong>Balance:</strong> The remaining 50% is handled directly
                between the Angler and Owner as specified in the listing
                (Online or Cash).
              </li>
            </ul>
          </section>

          <section className="rounded border border-amber-300 bg-teal-50 p-4">
            <h2 className="text-base font-bold text-amber-900">
              Cancellation &amp; Refunds
            </h2>
            <p className="mt-1.5 text-sm text-amber-950">
              Refund policies are set individually by Owners. Before booking,
              please review the specific cancellation policy on the listing page.
              Platform service fees are always non-refundable.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">
              4. Limitation of Liability
            </h2>
            <p className="mt-2">
              Anglers Hub acts as a facilitator. We are not responsible for the
              actual conduct of trips, the weather, the catch, or any physical
              incidents during the service. Users engage at their own risk and
              are encouraged to have appropriate insurance.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">
              5. Maritime &amp; Local Laws
            </h2>
            <p className="mt-2">
              All users must comply with the maritime laws of Malaysia and local
              fishing regulations. Owners must hold valid permits where required
              by law.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">
              6. Modifications to Service
            </h2>
            <p className="mt-2">
              We reserve the right to update these terms to reflect changes in
              our service or legal requirements. We will notify users of
              significant changes via email or app notifications.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">
              7. Contact Support
            </h2>
            <p className="mt-2">
              If you encounter any issues or have disputes regarding a booking,
              please contact us:
            </p>
            <div className="mt-3 rounded border border-zinc-300 bg-[#f2f4f4] p-4 text-sm">
              <p className="font-bold text-zinc-900">
                {COMPANY_INFO.anglersHub.supportEmail}
              </p>
              <p className="mt-1 text-xs text-zinc-600">
                Operated by {COMPANY_INFO.name} &bull; {COMPANY_INFO.fullAddress}
              </p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
