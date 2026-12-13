import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { DEPARTMENTS, getDepartmentBySlug } from "@/data/departments";
import { getProductsByDepartment } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { Badge } from "@/components/ui/Badge";

export function generateStaticParams() {
  return DEPARTMENTS.map((d) => ({ slug: d.slug }));
}

export default async function DepartmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) notFound();

  const products = getProductsByDepartment(dept.id);

  return (
    <div>
      <section className="bg-[#03061A] clinical-grid-bg py-16 lg:py-24 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/departments"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-[#FF6600]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Departments
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge variant="cyan">DEPARTMENT {dept.code}</Badge>
            <Badge variant="emerald">{products.length} Verified Product Groups</Badge>
          </div>

          <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
            {dept.name}
          </h1>
          <p className="mt-3 max-w-3xl text-lg text-slate-300">{dept.description}</p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {dept.highlights.map((h) => (
              <div
                key={h}
                className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#070D2E]/80 p-4 text-xs text-slate-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] light-grid-bg py-16 lg:py-24 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {dept.shortName} Equipment Systems
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
