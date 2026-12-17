import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/company";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { QuickContactStrip } from "@/components/quick-contact-strip";
import { CheckIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "About & Engineering Capabilities",
  description:
    "Butterworth workshop capabilities in acoustic engineering, sheet metal fabrication, CNC punching, welding, and industrial noise control delivery.",
};

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Specification & Site Review",
    detail:
      "Review consultant acoustic targets (dB(A) / NRC), structural drawings, or on-site noise source constraints.",
  },
  {
    step: "02",
    title: "CAD Shop Drawings",
    detail:
      "Prepare fabrication drawings, mounting details, and airflow/acoustic clearance checks for client approval.",
  },
  {
    step: "03",
    title: "Workshop Fabrication",
    detail:
      "Precision cutting, bending, perforation, welding, mineral wool infill assembly, and epoxy powder coating.",
  },
  {
    step: "04",
    title: "Delivery & Installation",
    detail:
      "Coordinated dispatch across Peninsular Malaysia with optional site installation across the Northern Corridor.",
  },
];

const SAMPLE_TRACK_RECORD = [
  {
    ref: "REF-01 [Sample]",
    location: "Perai Industrial Estate, Penang",
    scope: "Custom 500 kVA Standby Generator Acoustic Enclosure & Intake Louvres",
    outcome: "[~28 dB(A)] attenuation @ 1m",
  },
  {
    ref: "REF-02 [Sample]",
    location: "Batu Kawan Industrial Park, Penang",
    scope: "Perforated Steel Acoustic Wall Panels (50mm) for Compressor Bay",
    outcome: "NRC [0.90] wall lining",
  },
  {
    ref: "REF-03 [Sample]",
    location: "Kulim Hi-Tech Park, Kedah",
    scope: "Suspended Acoustic Ceiling Baffles for High-Bay Machining Floor",
    outcome: "Reverberation reduction",
  },
];

export default function CapabilitiesPage() {
  return (
    <div className="bg-white">
      <div className="border-b border-zinc-300 bg-[#f2f4f4]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Capabilities" }]}
          />
          <h1 className="text-2xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-3xl">
            About &amp; Engineering Capabilities
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-700">
            Practical acoustic engineering and precision metal fabrication
            operating from Butterworth, Pulau Pinang.
          </p>
        </div>
      </div>

      {/* Company Background & Workshop Proof */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xl font-bold text-zinc-900">
              Company Background
            </h2>
            <p className="text-base leading-relaxed text-zinc-700">
              {COMPANY_INFO.name} is an engineering-driven industrial supplier
              based in Bagan Dalam, Butterworth, Pulau Pinang. We focus on
              practical, durable noise control systems and custom sheet metal
              fabrications built for manufacturing plants, M&amp;E contractors,
              and commercial buildings.
            </p>
            <p className="text-base leading-relaxed text-zinc-700">
              By combining acoustic material specification with in-house metal
              fabrication, we eliminate coordination delays between acoustic
              consultants and steel workshops — delivering ready-to-install
              panels, louvres, baffles, and machine housings.
            </p>

            <div className="border border-zinc-300 bg-[#f2f4f4] p-5 mt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0e3a40]">
                Corporate Registration
              </h3>
              <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm">
                <div>
                  <dt className="text-xs text-zinc-600">Entity Name</dt>
                  <dd className="font-semibold text-zinc-900">
                    {COMPANY_INFO.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-600">SSM Registration</dt>
                  <dd className="font-mono font-semibold text-zinc-900 tabular-nums">
                    {COMPANY_INFO.ssmNumber}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs text-zinc-600">Workshop Address</dt>
                  <dd className="text-zinc-800">{COMPANY_INFO.fullAddress}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-zinc-300 bg-[#f2f4f4]">
              <Image
                src="/images/hero-workshop.jpg"
                alt="Industrial manufacturing floor and perforated acoustic wall panel installation"
                width={960}
                height={540}
                className="h-64 w-full object-cover border-b border-zinc-300 sm:h-72"
              />
              <div className="p-4 text-xs text-zinc-700">
                <p className="font-mono font-bold uppercase text-[#0e3a40]">
                  Bagan Dalam Fabrication &amp; Acoustic Assembly
                </p>
                <p className="mt-1">
                  Modular panels, flanged weather louvres, and custom welded
                  machine housings inspected prior to dispatch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="border-t border-zinc-200 bg-[#f2f4f4]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <h2 className="text-xl font-bold text-zinc-900">
            Workshop &amp; Acoustic Capabilities
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-zinc-300 bg-white p-6">
              <h3 className="text-base font-bold text-[#0e3a40]">
                Acoustic Product Manufacturing
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                  <span>
                    Modular perforated steel &amp; fabric-wrapped acoustic wall
                    panels
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                  <span>
                    Acoustic weather louvres (150mm / 300mm) for generator &amp;
                    AHU rooms
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                  <span>
                    Suspended acoustic ceiling baffles for high-bay factories
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                  <span>
                    Rectangular &amp; circular duct silencers and splitter
                    attenuators
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-[2px] border border-zinc-200 bg-white p-6">
              <h3 className="text-base font-bold text-[#0e3a40]">
                Industrial Metal Fabrication
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                  <span>
                    Sheet metal shearing, CNC punching, and press brake bending
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                  <span>
                    MIG / TIG structural welding (Mild Steel, GI, Aluminium,
                    Stainless Steel)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                  <span>
                    Custom generator canopies, compressor housings, and steel
                    skids
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                  <span>
                    Epoxy powder coating and industrial marine-grade paint
                    finishing
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Project Delivery Workflow + Sample Track Record */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-10">
        <div>
          <h2 className="text-xl font-bold text-zinc-900">
            Project Delivery Workflow
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[2px] border border-zinc-200 bg-white p-6"
              >
                <span className="font-mono text-xs font-bold text-[#0f766e]">
                  STEP {item.step}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-zinc-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Project Track Record Table */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold text-zinc-900">
              Representative Project Scopes
            </h2>
            <span className="text-xs text-zinc-600">
              Replace with client-approved project references prior to launch
            </span>
          </div>
          <div className="mt-4 overflow-x-auto border-t border-zinc-200">
            <table className="min-w-[640px] w-full border-collapse text-left text-sm">
              <thead className="border-b border-zinc-200 text-xs uppercase tracking-wider text-zinc-500">
                <tr>
                  <th className="py-3.5 pr-4 font-semibold">Ref</th>
                  <th className="py-3.5 px-4 font-semibold">Location</th>
                  <th className="py-3.5 px-4 font-semibold">Engineering Scope</th>
                  <th className="py-3.5 pl-4 font-semibold text-right">Target Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {SAMPLE_TRACK_RECORD.map((row) => (
                  <tr
                    key={row.ref}
                    className="transition-colors hover:bg-zinc-50"
                  >
                    <td className="py-4 pr-4 font-mono text-xs font-semibold text-zinc-500 whitespace-nowrap">
                      {row.ref}
                    </td>
                    <td className="py-4 px-4 font-medium text-zinc-900">
                      {row.location}
                    </td>
                    <td className="py-4 px-4 text-zinc-600">{row.scope}</td>
                    <td className="py-4 pl-4 text-right font-mono text-xs font-semibold text-[#0e3a40] tabular-nums whitespace-nowrap">
                      {row.outcome}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Service Coverage & Standards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="border border-zinc-300 bg-[#f2f4f4] p-5">
            <h3 className="text-base font-bold text-[#0e3a40]">
              Service &amp; Delivery Coverage
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-zinc-700 list-disc pl-5">
              {COMPANY_INFO.serviceCoverage.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          <div className="border border-zinc-300 bg-white p-5">
            <h3 className="text-base font-bold text-[#0e3a40]">
              Referenced Engineering Standards
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-zinc-700 list-disc pl-5">
              <li>
                <strong>[ASTM C423 / ISO 354]</strong> — Sound absorption and
                NRC test reference
              </li>
              <li>
                <strong>[BS 476 Part 6 &amp; 7 Class 0]</strong> — Fire
                propagation and surface spread of flame
              </li>
              <li>
                <strong>[DOE Malaysia Noise Guidelines]</strong> — Boundary
                noise limit targets for M&amp;E plant rooms
              </li>
            </ul>
            <div className="mt-4">
              <Link
                href="/rfq"
                className="text-xs font-semibold text-[#0f766e] hover:underline"
              >
                Request Project Consultation / Quote &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <QuickContactStrip />
    </div>
  );
}
