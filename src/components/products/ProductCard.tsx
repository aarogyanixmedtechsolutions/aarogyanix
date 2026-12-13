"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { ProductItem } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { useQuoteDrawer } from "@/components/products/QuoteDrawer";

export function ProductCard({ product }: { product: ProductItem }) {
  const { openQuote } = useQuoteDrawer();

  const updateTilt = (clientX: number, clientY: number, card: HTMLElement) => {
    const rect = card.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width - 0.5;
    const y = (clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    updateTilt(e.clientX, e.clientY, e.currentTarget);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    if (e.touches[0]) {
      updateTilt(e.touches[0].clientX, e.touches[0].clientY, e.currentTarget);
    }
  };

  const handleReset = (e: React.SyntheticEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
  };

  return (
    <article
      onPointerMove={handlePointerMove}
      onPointerLeave={handleReset}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleReset}
      className="equipment-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-all duration-300 will-change-transform hover:border-[#FF6600]/45 hover:shadow-[0_24px_52px_rgba(15,23,42,0.12)]"
    >
      <div>
        <Link
          href={`/products/${product.slug}`}
          className="relative flex h-56 w-full items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/70 p-6 border-b border-slate-100"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={420}
            height={280}
            className="h-full w-auto max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <span className="absolute right-3 top-3 rounded-full border border-slate-200 bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-600 backdrop-blur-sm">
            {product.series}
          </span>
        </Link>

        <div className="p-6 pb-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="navy">{product.category}</Badge>
          </div>

          <h3 className="mt-3 font-display text-xl font-bold text-slate-900 transition-colors group-hover:text-[#000066]">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
            {product.tagline}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
            {product.keyMetrics.slice(0, 4).map((metric) => (
              <div key={metric.label} className="rounded-lg bg-slate-50 px-3 py-2">
                <p className="text-[11px] font-medium text-slate-500">{metric.label}</p>
                <p className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 px-6 py-4">
        <div className="flex items-center gap-1.5 text-xs text-emerald-700">
          {product.certifications && product.certifications.length > 0 && (
            <>
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span className="font-mono">{product.certifications[0]}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openQuote(product.name)}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#000066] hover:text-[#000066] cursor-pointer"
          >
            Quote
          </button>
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1 rounded-lg bg-[#000066] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#000088]"
          >
            Specs
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
