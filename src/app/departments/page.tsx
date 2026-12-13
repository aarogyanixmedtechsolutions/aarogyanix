import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DEPARTMENTS } from "@/data/departments";
import { getProductsByDepartment } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = {
  title: "Clinical Departments | AarogyaNIX MedTech Solutions",
  description:
    "Explore hospital equipment ecosystems across Patient Monitoring & Diagnostics, NICU, Operating Theatre (OT), and Intensive Care Unit (ICU).",
};

export default function DepartmentsPage() {
  return (
    <div className="bg-[#03061A] clinical-grid-bg py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Clinical Solutions"
          title="Hospital Departments"
          subtitle="Select a clinical department to explore verified medical systems, workflow integration, and technical specifications."
          theme="dark"
        />

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {DEPARTMENTS.map((dept) => {
            const deptProducts = getProductsByDepartment(dept.id);
            return (
              <div
                key={dept.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#070D2E]/90 p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-[#FF6600]">
                      {dept.code}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {deptProducts.length} Product Groups
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-bold text-white">
                    {dept.name}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-[#FF6600]">
                    {dept.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {dept.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {dept.groups.map((g) => (
                      <span
                        key={g}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {g}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
                    {dept.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <Link
                    href={`/departments/${dept.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF6600] hover:text-[#FF8533]"
                  >
                    View {dept.shortName} Portfolio
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
