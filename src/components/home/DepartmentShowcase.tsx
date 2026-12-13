"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { DEPARTMENTS } from "@/data/departments";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";

const DEPT_IMAGES: Record<string, string> = {
  "monitoring-diagnostics": "/images/products/k-pro-series.webp",
  nicu: "/images/products/bq80.webp",
  ot: "/images/products/ax-series-a7.webp",
  icu: "/images/products/v8-v5-v2-v3.webp",
};

export function DepartmentShowcase() {
  const trackRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            DEPARTMENTS.length - 1,
            Math.floor(self.progress * DEPARTMENTS.length)
          );
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });
    });

    mm.add("(max-width: 1023px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        ".mobile-dept-card",
        trackRef.current
      );
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 36, opacity: 0, scale: 0.94, rotateX: 16, transformPerspective: 1000 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          }
        );

        const img = card.querySelector(".mobile-dept-img");
        if (img) {
          gsap.fromTo(
            img,
            { scale: 0.88, y: 12, rotateY: -6, transformPerspective: 900 },
            {
              scale: 1.04,
              y: -8,
              rotateY: 6,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    });

    return () => mm.revert();
  }, []);

  const activeDept = DEPARTMENTS[activeIndex];

  return (
    <section
      ref={trackRef}
      id="departments-showcase"
      className="relative bg-[#0B0E16] border-t border-white/10 lg:h-[260vh]"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center py-14 sm:py-16 lg:py-0">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Scroll-Scrubbed Clinical Tour"
              title="Four Integrated Hospital Departments"
              subtitle="Scroll to step through AarogyaNIX's complete hospital architecture."
              theme="dark"
            />
            <span className="hidden font-mono text-xs text-[#FF6600] lg:inline-block">
              0{activeIndex + 1} / 0{DEPARTMENTS.length}
            </span>
          </div>

          {/* Desktop Interactive Split */}
          <div className="mt-10 hidden grid-cols-12 gap-8 lg:grid">
            <div className="col-span-5 space-y-3">
              {DEPARTMENTS.map((dept, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full rounded-2xl border p-5 text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "border-[#FF6600]/70 bg-white/[0.07] backdrop-blur-xl shadow-[0_12px_36px_rgba(255,102,0,0.14)]"
                        : "border-white/10 bg-white/[0.02] opacity-60 hover:opacity-90"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#FF6600]">
                        {dept.code}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {dept.groups.length} Systems
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      {dept.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400 line-clamp-1">
                      {dept.tagline}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="col-span-7 perspective-stage">
              <div className="glass-panel grid h-full grid-cols-12 overflow-hidden rounded-3xl">
                <div className="relative col-span-6 flex items-center justify-center overflow-hidden bg-white p-8">
                  {DEPARTMENTS.map((dept, idx) => (
                    <Image
                      key={dept.id}
                      src={DEPT_IMAGES[dept.id]}
                      alt={dept.name}
                      width={440}
                      height={440}
                      className={`absolute inset-0 m-auto max-h-[360px] w-auto object-contain p-6 transition-all duration-500 ease-out will-change-transform ${
                        idx === activeIndex
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-95 pointer-events-none"
                      }`}
                    />
                  ))}
                </div>

                <div className="col-span-6 flex flex-col justify-between p-8">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-[#FF6600]">
                      Department {activeDept.code}
                    </span>
                    <h3 className="mt-2 font-display text-3xl font-bold text-white">
                      {activeDept.shortName}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {activeDept.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                      {activeDept.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs text-slate-200"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <Link
                      href={`/departments/${activeDept.slug}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#FF6600] px-5 py-2.5 text-sm font-semibold text-[#03061A] hover:bg-[#FF8533]"
                    >
                      Explore {activeDept.shortName}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile 3D Glass Stacked Cards */}
          <div className="perspective-stage mt-8 grid grid-cols-1 gap-5 lg:hidden">
            {DEPARTMENTS.map((dept) => (
              <Tilt3DCard key={dept.id} maxTilt={6} className="mobile-dept-card rounded-2xl">
                <div className="glass-panel overflow-hidden rounded-2xl">
                  <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-b from-white to-slate-100 p-5">
                    <Image
                      src={DEPT_IMAGES[dept.id]}
                      alt={dept.name}
                      width={320}
                      height={220}
                      className="mobile-dept-img max-h-full w-auto object-contain will-change-transform"
                    />
                    <span className="absolute right-3 top-3 rounded-full bg-[#090B10]/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#FF6600] backdrop-blur-md">
                      {dept.code}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-bold text-white">
                      {dept.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {dept.description}
                    </p>
                    <Link
                      href={`/departments/${dept.slug}`}
                      className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#FF6600] px-4 py-2 text-xs font-semibold text-[#090B10]"
                    >
                      Explore {dept.shortName}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
