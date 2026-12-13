import React from "react";
import { EcosystemSection } from "@/components/home/EcosystemSection";
import { TrustCtaSection } from "@/components/home/TrustCtaSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Turnkey Hospital Solutions | AarogyaNIX MedTech Solutions",
  description:
    "End-to-end hospital department planning, HL7/HIS integration, and turnkey ICU, OT, NICU, and Monitoring installations.",
};

const SOLUTIONS = [
  {
    title: "Turnkey ICU & Critical Care Wing",
    items: [
      "V8 / V5 / V3 ICU Ventilators + V1 / EV5 Transport Ventilators",
      "K18 Pro / NMPro Modular Patient Monitors with eCenter-CMS",
      "MX8900 2–24 Slot Infusion Workstations (M800 + ME900) & SCD600 DVT",
    ],
  },
  {
    title: "Modular Operating Theatre (OT) Suite",
    items: [
      "AX-900 / AX-700 / A7 Low-Flow Anesthesia Workstations",
      "L9 / L5 / L3 DC-Dimmed Shadowless LED Surgical Lights",
      "W5 / W3 Electro-Hydraulic & WE1 / WE2 C-Arm Compatible OT Tables",
    ],
  },
  {
    title: "Level-III NICU & Perinatal Care",
    items: [
      "BQ80 4-in-1 Infant Radiant Warmers with T-Piece Resuscitation",
      "B3 / B5 / B8 Neonatal Incubators with Apnea Self-Rescue",
      "NV10 / NV9 / NV8 / NV7 Non-Invasive & nHFO Neonatal Ventilators",
    ],
  },
];

export default function SolutionsPage() {
  return (
    <div>
      <section className="bg-[#03061A] clinical-grid-bg py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Turnkey Engineering"
            title="Integrated Clinical Solutions"
            subtitle="Designed for multi-specialty hospitals, medical colleges, and nursing homes seeking unified equipment ecosystems."
            theme="dark"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SOLUTIONS.map((sol) => (
              <div
                key={sol.title}
                className="rounded-2xl border border-white/10 bg-[#070D2E]/85 p-7"
              >
                <h2 className="font-display text-2xl font-bold text-white">
                  {sol.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {sol.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6600]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EcosystemSection />
      <TrustCtaSection />
    </div>
  );
}
