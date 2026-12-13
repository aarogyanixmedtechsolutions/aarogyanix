"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { DEPARTMENTS } from "@/data/departments";
import { useQuoteDrawer } from "@/components/products/QuoteDrawer";

const NAV_LINKS = [
  { href: "/products", label: "Equipment Catalog" },
  { href: "/solutions", label: "Turnkey Solutions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [deptOpen, setDeptOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openQuote } = useQuoteDrawer();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/90 bg-white/92 shadow-[0_8px_32px_rgba(4,7,18,0.12)] backdrop-blur-2xl"
          : "border-b border-slate-200/70 bg-white/85 backdrop-blur-xl"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "h-16" : "h-[72px]"
        }`}
      >
        {/* Transparent Logo */}
        <Link
          href="/"
          className="flex items-center transition-transform duration-200 hover:scale-[1.02]"
          aria-label="AarogyaNIX MedTech Solutions Home"
        >
          <Image
            src="/logo.svg"
            alt="AarogyaNIX MedTech Solutions"
            width={165}
            height={42}
            className="h-9 w-auto object-contain"
            priority
          />
        </Link>

        {/* Interactive Desktop Navigation */}
        <nav className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/70 p-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setDeptOpen(true)}
            onMouseLeave={() => setDeptOpen(false)}
          >
            <Link
              href="/departments"
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                pathname.startsWith("/departments")
                  ? "bg-[#000066] text-white shadow-sm"
                  : "text-slate-700 hover:bg-white hover:text-[#000066]"
              }`}
            >
              Departments
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  deptOpen ? "rotate-180" : ""
                }`}
              />
            </Link>

            {deptOpen && (
              <div className="absolute left-0 top-full pt-2.5">
                <div className="w-[420px] rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-[0_24px_64px_rgba(4,7,18,0.18)] backdrop-blur-2xl">
                  <div className="mb-2 flex items-center justify-between px-2 pt-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#000066]">
                      Clinical Departments
                    </span>
                    <Link
                      href="/departments"
                      onClick={() => setDeptOpen(false)}
                      className="text-xs font-medium text-slate-500 hover:text-[#000066]"
                    >
                      View All →
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 gap-1">
                    {DEPARTMENTS.map((dept) => (
                      <Link
                        key={dept.id}
                        href={`/departments/${dept.slug}`}
                        onClick={() => setDeptOpen(false)}
                        className="group flex items-start justify-between rounded-xl p-3 transition-all hover:bg-slate-50"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] font-bold text-[#000066]">
                              {dept.code}
                            </span>
                            <span className="font-display text-sm font-bold text-slate-900 group-hover:text-[#000066]">
                              {dept.name}
                            </span>
                          </div>
                          <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                            {dept.tagline}
                          </p>
                        </div>
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#000066]" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-[#000066] text-white shadow-sm"
                    : "text-slate-700 hover:bg-white hover:text-[#000066]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/products"
            aria-label="Search equipment catalog"
            className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-700 transition-colors hover:border-[#000066] hover:text-[#000066]"
          >
            <Search className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => openQuote()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#000066] px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(0,0,102,0.22)] transition-all hover:bg-[#000088] cursor-pointer"
          >
            <span className="h-2 w-2 rounded-full bg-[#00D4FF] animate-pulse" />
            Request Quote
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg border border-slate-200 p-2 text-slate-800 lg:hidden cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-5 lg:hidden">
          <div className="flex flex-col gap-2">
            <Link
              href="/departments"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-900 hover:bg-slate-100"
            >
              Clinical Departments
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-900 hover:bg-slate-100"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openQuote();
              }}
              className="mt-2 rounded-lg bg-[#000066] px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Request Hospital Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
