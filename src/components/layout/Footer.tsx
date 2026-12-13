import React from "react";
import Link from "next/link";
import Image from "next/image";
import { DEPARTMENTS } from "@/data/departments";

const PRIMARY_EMAIL = "aarogyanixmedtechsolutions@gmail.com";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-700">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label="AarogyaNIX MedTech Solutions"
            >
              <Image
                src="/logo.svg"
                alt="AarogyaNIX MedTech Solutions"
                width={170}
                height={44}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Turnkey ICU, Operating Theatre, NICU, and Patient Monitoring medical
              equipment solutions engineered for clinical precision.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://wa.me/919978385284"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="rounded-lg border border-slate-200 bg-white p-2 shadow-sm transition-colors hover:border-[#FF6600]"
              >
                <Image src="/whatsapp.svg" alt="WhatsApp" width={18} height={18} />
              </a>
              <a
                href="https://www.linkedin.com/company/aarogyanix/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-lg border border-slate-200 bg-white p-2 shadow-sm transition-colors hover:border-[#000066]"
              >
                <Image src="/linkedin.svg" alt="LinkedIn" width={18} height={18} />
              </a>
              <a
                href="/contact"
                aria-label="Instagram"
                className="rounded-lg border border-slate-200 bg-white p-2 shadow-sm transition-colors hover:border-[#FF6600]"
              >
                <Image src="/instagram.svg" alt="Instagram" width={18} height={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#000066]">
              Clinical Departments
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.id}>
                  <Link
                    href={`/departments/${dept.slug}`}
                    className="text-slate-600 transition-colors hover:text-[#FF6600]"
                  >
                    {dept.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#000066]">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products" className="text-slate-600 hover:text-[#FF6600]">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="text-slate-600 hover:text-[#FF6600]">
                  Turnkey Hospital Solutions
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-600 hover:text-[#FF6600]">
                  Certifications &amp; Quality
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-600 hover:text-[#FF6600]">
                  Request a Quote (RFQ)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#000066]">
              Procurement Desk
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <Image src="/email.svg" alt="Email" width={16} height={16} className="mt-0.5 shrink-0" />
                <a
                  href={`mailto:${PRIMARY_EMAIL}`}
                  className="break-all font-medium text-[#000066] hover:text-[#FF6600]"
                >
                  {PRIMARY_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Image src="/mobile.svg" alt="Phone" width={16} height={16} />
                <a
                  href="https://wa.me/919978385284"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#000066] hover:text-[#FF6600]"
                >
                  +91 99783 85284
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Image src="/location.svg" alt="Location" width={16} height={16} />
                <span>Pan-India Turnkey Supply</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} AarogyaNIX MedTech Solutions. All rights reserved.</p>
          <p className="font-mono text-slate-600">
            COMEN Authorized Clinical Portfolio • CE Certified &amp; EN 1789 Compliant
          </p>
        </div>
      </div>
    </footer>
  );
}
