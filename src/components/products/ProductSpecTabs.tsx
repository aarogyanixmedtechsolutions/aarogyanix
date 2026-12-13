"use client";

import React, { useState } from "react";
import { ProductModelSpec } from "@/data/types";

interface ProductSpecTabsProps {
  specifications: Record<string, string>;
  modelSpecs?: ProductModelSpec[];
}

export function ProductSpecTabs({
  specifications,
  modelSpecs,
}: ProductSpecTabsProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  const hasMultiple = modelSpecs && modelSpecs.length > 1;
  const activeSpecs = hasMultiple
    ? modelSpecs[activeIdx]?.specifications ?? specifications
    : specifications;

  return (
    <div>
      {hasMultiple && (
        <div className="mt-4 flex flex-wrap gap-2">
          {modelSpecs.map((item, idx) => (
            <button
              key={item.model}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`rounded-lg px-4 py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
                idx === activeIdx
                  ? "bg-[#000066] text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-[#FF6600] hover:text-[#FF6600]"
              }`}
            >
              {item.model} Specifications
            </button>
          ))}
        </div>
      )}

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <dl className="divide-y divide-slate-100">
          {Object.entries(activeSpecs).map(([key, val]) => (
            <div
              key={key}
              className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-3 sm:gap-4"
            >
              <dt className="text-sm font-semibold text-slate-900">{key}</dt>
              <dd className="text-sm leading-relaxed text-slate-700 sm:col-span-2">
                {val}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
