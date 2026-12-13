import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrustCtaSection } from "@/components/home/TrustCtaSection";
import { ShieldCheck, Award, Activity } from "lucide-react";

export const metadata = {
  title: "About & Compliance | AarogyaNIX MedTech Solutions",
  description:
    "About AarogyaNIX MedTech Solutions, regulatory compliance (CE 1639, CE 0598, CE 0197, EN 1789), and biomedical engineering support.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="bg-[#03061A] clinical-grid-bg py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Clinical Trust"
            title="About AarogyaNIX MedTech Solutions"
            subtitle="Delivering hospital-grade critical care, operating theatre, neonatal, and diagnostic systems backed by verified technical transparency."
            theme="dark"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#070D2E]/85 p-7">
              <ShieldCheck className="h-8 w-8 text-emerald-400" />
              <h2 className="mt-4 font-display text-xl font-bold text-white">
                Regulatory Compliance
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Portfolio systems carry international certifications including CE
                1639, CE 0598, CE 0197, EN 1789 ambulance transport certification,
                and IP34/IP44/IP68 ingress protection ratings.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#070D2E]/85 p-7">
              <Award className="h-8 w-8 text-[#FF6600]" />
              <h2 className="mt-4 font-display text-xl font-bold text-white">
                Verified Specifications
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Every clinical parameter, ventilation mode, and mechanical dimension
                published on this platform is traced directly to 38 verified COMEN
                product brochures and the 2026 Master Catalogue.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#070D2E]/85 p-7">
              <Activity className="h-8 w-8 text-emerald-400" />
              <h2 className="mt-4 font-display text-xl font-bold text-white">
                Biomedical Lifecycle Support
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                From pre-installation OT/ICU planning and HL7/CMS network setup to
                operator training and preventive maintenance.
              </p>
            </div>
          </div>
        </div>
      </section>
      <TrustCtaSection />
    </div>
  );
}
