import React from "react";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/company";
import { AnglersHubLegalNav } from "@/components/anglershub-legal-nav";
import { DeleteAccountForm } from "@/components/delete-account-form";

export const metadata: Metadata = {
  title: "AnglersHub Account & Data Deletion",
  description:
    "Instructions and web request form to permanently delete your AnglersHub account and personal data.",
};

export default function AnglersHubDeleteAccountPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-6">
        <AnglersHubLegalNav />

        <header className="border-b border-zinc-200 pb-5">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Account &amp; Data Deletion — AnglersHub
          </h1>
          <p className="mt-2 text-xs text-zinc-600">
            App: {COMPANY_INFO.anglersHub.appName} &bull; Operated by{" "}
            {COMPANY_INFO.name} (SSM: {COMPANY_INFO.ssmNumber})
          </p>
        </header>

        <div className="space-y-8 text-sm leading-relaxed text-zinc-800">
          {/* Option 1: In-App Deletion */}
          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">
              Option 1: Delete Immediately Inside the Mobile App
            </h2>
            <p className="mt-2 text-zinc-700">
              If you still have {COMPANY_INFO.anglersHub.appName} installed on
              your iOS or Android device, you can delete your account instantly:
            </p>
            <ol className="mt-3 list-decimal pl-5 space-y-1.5">
              <li>
                Open the <strong>AnglersHub</strong> app and sign in to your
                account.
              </li>
              <li>
                Navigate to <strong>Profile</strong> &rarr;{" "}
                <strong>Privacy Settings</strong>.
              </li>
              <li>
                Tap <strong>Delete my account</strong> and confirm{" "}
                <strong>Delete Permanently</strong>.
              </li>
              <li>
                You will be immediately logged out and your account will be
                scheduled for permanent removal.
              </li>
            </ol>
          </section>

          {/* Option 2: Web Request Form */}
          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">
              Option 2: Request Account Deletion via Web Form
            </h2>
            <p className="mt-2 mb-4 text-zinc-700">
              If you have already uninstalled the app or cannot sign in, submit
              your registered email below (or email{" "}
              <a
                href={`mailto:${COMPANY_INFO.anglersHub.supportEmail}`}
                className="font-semibold text-[#0e3a40] underline"
              >
                {COMPANY_INFO.anglersHub.supportEmail}
              </a>
              ):
            </p>
            <DeleteAccountForm />
          </section>

          {/* Data Retention & Deletion Table */}
          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">
              What Data Is Deleted vs. Retained
            </h2>
            <div className="mt-3 overflow-hidden rounded border border-zinc-300">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-[#f2f4f4] text-xs uppercase tracking-wider text-[#0e3a40]">
                  <tr className="border-b border-zinc-300">
                    <th className="w-1/3 px-4 py-3 font-bold">Data Category</th>
                    <th className="w-2/3 px-4 py-3 font-bold">
                      Deletion &amp; Retention Policy
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  <tr className="bg-white">
                    <td className="px-4 py-3 font-semibold text-zinc-900 align-top">
                      Profile &amp; Identity Data
                    </td>
                    <td className="px-4 py-3 text-zinc-700 align-top">
                      Permanently deleted (name, email, phone number, AWS Cognito
                      credentials, and saved payment methods).
                    </td>
                  </tr>
                  <tr className="bg-zinc-50">
                    <td className="px-4 py-3 font-semibold text-zinc-900 align-top">
                      Messages, Reviews &amp; Saved Spots
                    </td>
                    <td className="px-4 py-3 text-zinc-700 align-top">
                      Permanently deleted or disassociated upon completion of
                      account deletion.
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-3 font-semibold text-zinc-900 align-top">
                      Transaction &amp; Tax Records
                    </td>
                    <td className="px-4 py-3 text-zinc-700 align-top">
                      Completed financial booking invoices/payout records are
                      retained in anonymized form for up to{" "}
                      <strong>7 years</strong> solely to comply with Malaysian
                      statutory tax and accounting regulations.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
