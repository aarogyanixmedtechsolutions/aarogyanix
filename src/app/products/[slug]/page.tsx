import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { AlertTriangle, ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { getDepartmentById } from "@/data/departments";
import { Badge } from "@/components/ui/Badge";
import { ProductCard } from "@/components/products/ProductCard";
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
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  return (
    <div>
      {/* Comen-style Clean Split Product Hero */}
      <section className="bg-[#03061A] clinical-grid-bg py-14 lg:py-20 border-b border-white/10">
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
            <span>/</span>
            <span className="text-slate-200">{product.name}</span>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left: Studio Product Render */}
            <div className="lg:col-span-5">
              <div className="relative flex h-[340px] sm:h-[420px] items-center justify-center rounded-3xl border border-white/15 bg-white p-8 shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={520}
                  height={440}
                  priority
                  className="max-h-full w-auto object-contain"
                />
              </div>
            </div>

            {/* Right: Model Overview & Key Metrics */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="orange">{product.category}</Badge>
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
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
                {product.tagline}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {product.keyMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/10 bg-[#070D2E]/90 p-4"
                  >
                    <p className="text-xs text-slate-400">{m.label}</p>
                    <p className="mt-1 font-mono text-lg font-bold text-[#FF6600] tabular-nums">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <ProductDetailQuoteButton productName={product.name} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Highlights + Full-Width Technical Specs */}
      <section className="bg-[#F8FAFC] light-grid-bg py-16 lg:py-24 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {product.features && product.features.length > 0 && (
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#000066]">
                Clinical Engineering
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Key Features &amp; Capabilities
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {product.features.map((feat) => (
                  <div
                    key={feat.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-center gap-2.5 text-[#000066]">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#FF6600]" />
                      <h3 className="font-display text-lg font-bold">{feat.title}</h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {feat.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#000066]">
              Datasheet
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              Technical Specifications
            </h2>
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <dl className="divide-y divide-slate-100">
                {Object.entries(product.specifications).map(([key, val]) => (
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

            {product.discrepancies && product.discrepancies.length > 0 && (
              <div className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <h3 className="text-sm font-bold text-amber-900">
                      Specification Version Note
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

          {related.length > 0 && (
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#000066]">
                Compare Versions
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Other {product.category} Models
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
