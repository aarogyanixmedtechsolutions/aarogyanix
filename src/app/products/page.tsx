import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCatalogClient } from "@/components/products/ProductCatalogClient";

export const metadata = {
  title: "Equipment Catalog | AarogyaNIX MedTech Solutions",
  description:
    "Browse all verified COMEN ICU, OT, NICU, Patient Monitoring, ECG, Defibrillator, and Fetal Monitoring systems.",
};

export default function ProductsPage() {
  return (
    <div>
      <section className="bg-[#03061A] clinical-grid-bg py-14 lg:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Verified Portfolio"
            title="Medical Equipment Catalog"
            subtitle="Filter by clinical department, equipment category, or model number. Every specification is traced directly to its source brochure."
            theme="dark"
          />
        </div>
      </section>

      <section className="bg-[#F8FAFC] light-grid-bg py-14 lg:py-20 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalogClient />
        </div>
      </section>
    </div>
  );
}
