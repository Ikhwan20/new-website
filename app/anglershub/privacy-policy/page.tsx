import React from "react";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/company";
import { AnglersHubLegalNav } from "@/components/anglershub-legal-nav";

export const metadata: Metadata = {
  title: "AnglersHub Privacy Policy",
  description:
    "Official Privacy Policy for the AnglersHub mobile and web platform, owned and operated by North Engineering Works.",
};

export default function AnglersHubPrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-6">
        <AnglersHubLegalNav />

        <header className="border-b border-zinc-200 pb-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-600">
            Last Updated: {COMPANY_INFO.anglersHub.lastUpdated}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Privacy Policy — AnglersHub
          </h1>
          <p className="mt-2 text-xs text-zinc-600">
            Platform: {COMPANY_INFO.anglersHub.appName} (iOS, Android &amp;{" "}
            {COMPANY_INFO.anglersHub.domain}) &bull; Data Controller:{" "}
            {COMPANY_INFO.name} (SSM: {COMPANY_INFO.ssmNumber})
          </p>
        </header>

        <article className="space-y-6 text-sm leading-relaxed text-zinc-800">
          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">1. Introduction</h2>
            <p className="mt-2">
              Welcome to Anglers Hub, a platform operated by{" "}
              {COMPANY_INFO.name}. We respect your privacy and are committed to
              protecting your personal data. This Privacy Policy informs you how
              we look after your personal data when you use our mobile and web
              application ({COMPANY_INFO.anglersHub.domain}) and tells you about
              your privacy rights.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">
              2. Data We Collect
            </h2>
            <p className="mt-2">
              At Anglers Hub, we believe in being minimal and transparent about
              the data we collect to provide you with the best fishing
              experience:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>
                <strong>Identity Data:</strong> Name, phone number, and email
                address (managed securely via AWS Cognito).
              </li>
              <li>
                <strong>Financial Data:</strong> All payments are processed
                through our licensed payment gateway partners (Curlec / Xendit).
                We never store your full payment card details on our servers.
              </li>
              <li>
                <strong>Location Data:</strong> We use GPS data to provide tide
                charts, weather, and nearby fishing spot recommendations.
              </li>
              <li>
                <strong>Booking &amp; Usage Data:</strong> Details about trips
                you have booked or hosted, along with anonymous technical data
                like device/browser type and interaction patterns to improve our
                service.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">
              3. How We Use Your Data
            </h2>
            <p className="mt-2">
              Your data is exclusively used to power the features of the
              platform:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>
                Managing your account and secure session authentication.
              </li>
              <li>Sending booking confirmations and trip updates.</li>
              <li>
                Providing accurate local weather, tide, and marine conditions.
              </li>
              <li>
                Developing new features and maintaining platform reliability and
                safety.
              </li>
            </ul>
          </section>

          <section className="rounded border border-zinc-300 bg-[#f2f4f4] p-4">
            <h2 className="text-base font-bold text-[#0e3a40]">
              Security Infrastructure
            </h2>
            <p className="mt-1.5 text-sm text-zinc-700">
              We leverage industry-standard encryption through Amazon Web
              Services (AWS) to ensure your personal data stays private and
              secure.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">
              4. Third-Party Services
            </h2>
            <p className="mt-2">
              We partner with industry providers to ensure service reliability:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>
                <strong>AWS (Amplify / Cognito):</strong> Secure cloud
                infrastructure and identity management.
              </li>
              <li>
                <strong>Curlec / Xendit:</strong> Payment gateway processing for
                Malaysia and Southeast Asia.
              </li>
              <li>
                <strong>OpenWeather:</strong> Marine and weather data
                forecasting based on location.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">5. Your Rights</h2>
            <p className="mt-2">
              You retain full control over your data. You have the right to
              access, correct, or request deletion of your information at any
              time via your in-app Profile &rarr; Privacy Settings, through our{" "}
              <a
                href="/anglershub/delete-account"
                className="font-semibold text-[#0e3a40] underline"
              >
                Account Deletion page
              </a>
              , or by contacting our support team.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0e3a40]">6. Contact Us</h2>
            <p className="mt-2">
              For any questions regarding our privacy practices, please reach out
              to us at:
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
