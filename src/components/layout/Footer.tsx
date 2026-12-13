import React from "react";
import Link from "next/link";
import Image from "next/image";
import { DEPARTMENTS } from "@/data/departments";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040712] text-slate-300">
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
                width={165}
                height={42}
                className="h-9 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Turnkey ICU, Operating Theatre, NICU, and Patient Monitoring medical
              equipment solutions engineered for clinical precision.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="/contact"
                aria-label="WhatsApp"
                className="rounded-lg border border-white/10 bg-white/5 p-2 hover:border-[#00D4FF]/50"
              >
                <Image src="/whatsapp.svg" alt="WhatsApp" width={18} height={18} />
              </a>
              <a
                href="/contact"
                aria-label="LinkedIn"
                className="rounded-lg border border-white/10 bg-white/5 p-2 hover:border-[#00D4FF]/50"
              >
                <Image src="/linkedin.svg" alt="LinkedIn" width={18} height={18} />
              </a>
              <a
                href="/contact"
                aria-label="Instagram"
                className="rounded-lg border border-white/10 bg-white/5 p-2 hover:border-[#00D4FF]/50"
              >
                <Image src="/instagram.svg" alt="Instagram" width={18} height={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D4FF]">
              Clinical Departments
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.id}>
                  <Link
                    href={`/departments/${dept.slug}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {dept.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D4FF]">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products" className="text-slate-400 hover:text-white">
                  Full Equipment Catalog
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="text-slate-400 hover:text-white">
                  Turnkey Hospital Solutions
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-400 hover:text-white">
                  Certifications & Quality
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white">
                  Request a Quote (RFQ)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D4FF]">
              Procurement Desk
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <Image src="/email.svg" alt="Email" width={16} height={16} />
                <span>info@aarogyanix.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Image src="/mobile.svg" alt="Phone" width={16} height={16} />
                <span>Hospital Sales & Biomedical Support</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Image src="/location.svg" alt="Location" width={16} height={16} />
                <span>Pan-India Turnkey Supply</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} AarogyaNIX MedTech Solutions. All rights reserved.</p>
          <p className="font-mono">
            COMEN Authorized Clinical Portfolio • CE 1639 / CE 0598 / CE 0197 / EN 1789
          </p>
        </div>
      </div>
    </footer>
  );
}
