import React, { Suspense } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCatalogClient } from "@/components/products/ProductCatalogClient";

export const metadata = {
  title: "Products | AarogyaNIX MedTech Solutions",
  description:
    "Browse all verified COMEN ICU, OT, NICU, Patient Monitoring, ECG, Defibrillator, and Fetal Monitoring products.",
};

export default function ProductsPage() {
  return (
    <div>
      <section className="bg-[#090B10] clinical-grid-bg py-14 lg:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Verified Portfolio"
            title="Medical Products"
            subtitle="Filter by equipment category, clinical department, or model number. Every specification is traced directly to its source brochure."
            theme="dark"
          />
        </div>
      </section>

      <section className="bg-[#F8FAFC] light-grid-bg py-14 lg:py-20 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="py-12 text-center text-sm text-slate-500">Loading products...</div>}>
            <ProductCatalogClient />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
