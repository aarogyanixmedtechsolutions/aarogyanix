"use client";

import React from "react";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useQuoteDrawer } from "@/components/products/QuoteDrawer";

const CERTIFICATIONS = [
  "CE 1639",
  "CE 0598",
  "CE 0197",
  "EN 1789 Ambulance",
  "EN 794-3",
  "Red Dot 2021",
];

export function TrustCtaSection() {
  const { openQuote } = useQuoteDrawer();

  return (
    <section className="bg-gradient-to-br from-[#000066] via-[#03061A] to-[#070D2E] py-20 lg:py-24 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF6600]">
              Turnkey Hospital Procurement
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Equipping a New ICU, OT, or NICU Wing?
            </h2>
            <p className="mt-4 max-w-2xl text-base text-slate-300">
              Request technical datasheets, biomedical compliance certificates, or a
              customized department quotation from our clinical engineering team.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {CERTIFICATIONS.map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {cert}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
            <Button
              onClick={() => openQuote()}
              variant="cyan"
              className="px-6 py-3 text-base"
            >
              Request Turnkey Quote
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              href="/contact"
              variant="outline-dark"
              className="px-6 py-3 text-base"
            >
              Contact Desk
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
