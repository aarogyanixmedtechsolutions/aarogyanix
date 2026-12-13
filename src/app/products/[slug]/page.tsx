import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { AlertTriangle, ArrowLeft, FileCheck2, ShieldCheck } from "lucide-react";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { getDepartmentById } from "@/data/departments";
import { Badge } from "@/components/ui/Badge";
import { ProductDetailQuoteButton } from "@/components/products/ProductDetailQuoteButton";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const dept = getDepartmentById(product.department);

  return (
    <div>
      <section className="bg-[#03061A] clinical-grid-bg py-16 lg:py-24 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
            <Link href="/products" className="inline-flex items-center gap-1.5 hover:text-[#FF6600]">
              <ArrowLeft className="h-3.5 w-3.5" />
              Equipment Catalog
            </Link>
            {dept && (
              <>
                <span>/</span>
                <Link href={`/departments/${dept.slug}`} className="hover:text-[#FF6600]">
                  {dept.shortName}
                </Link>
              </>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="cyan">{product.category}</Badge>
                <Badge variant="emerald">{product.series}</Badge>
                {product.certifications?.map((cert) => (
                  <Badge key={cert} variant="emerald">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {cert}
                  </Badge>
                ))}
              </div>

              <h1 className="mt-5 font-display text-3xl font-bold text-white sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-slate-300">{product.tagline}</p>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {product.keyMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/10 bg-[#070D2E]/90 p-4"
                  >
                    <p className="text-xs text-slate-400">{m.label}</p>
                    <p className="mt-1 font-mono text-xl font-bold text-[#FF6600] tabular-nums">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <ProductDetailQuoteButton productName={product.name} />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative flex h-[340px] sm:h-[400px] items-center justify-center rounded-2xl border border-white/15 bg-white p-6 shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={520}
                  height={420}
                  priority
                  className="max-h-full w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] light-grid-bg py-16 lg:py-24 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Verified Technical Specifications
              </h2>
              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <dl className="divide-y divide-slate-100">
                  {Object.entries(product.specifications).map(([key, val]) => (
                    <div
                      key={key}
                      className="spec-row grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-3 sm:gap-4"
                    >
                      <dt className="text-sm font-semibold text-slate-900">{key}</dt>
                      <dd className="text-sm leading-relaxed text-slate-700 sm:col-span-2">
                        {val}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {product.discrepancies && product.discrepancies.length > 0 && (
                <div className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-5">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                    <div>
                      <h3 className="text-sm font-bold text-amber-900">
                        Cross-Document Specification Note
                      </h3>
                      <ul className="mt-1.5 space-y-1 text-xs text-amber-800">
                        {product.discrepancies.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-[#000066]">
                  <FileCheck2 className="h-5 w-5" />
                  <h3 className="font-display text-lg font-bold">
                    Verified Source Documents
                  </h3>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  All specifications on this page are extracted directly from:
                </p>
                <ul className="mt-4 space-y-2">
                  {product.sources.map((src) => (
                    <li
                      key={src}
                      className="rounded-lg bg-slate-50 px-3 py-2 font-mono text-[11px] text-slate-700 break-all"
                    >
                      {src}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
