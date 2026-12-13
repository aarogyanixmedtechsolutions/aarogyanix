"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";

const LEFT_CALLOUTS = [
  {
    id: "callout-1",
    title: "Double-Driven Gas Delivery",
    metric: "≥ 210 L/min",
    detail: "Pneumatic central air + backup high-performance VS-10 turbine.",
  },
  {
    id: "callout-3",
    title: "iV-Cycle Synchronization",
    metric: "13+10+HFNC",
    detail: "Intelligent inspiratory & expiratory breath sensing across all ages.",
  },
];

const RIGHT_CALLOUTS = [
  {
    id: "callout-2",
    title: "18.5\" Detachable Display",
    metric: "270° / 45°",
    detail: "Separate screen from main unit for remote infectious ward control.",
  },
  {
    id: "callout-4",
    title: "Dual-Channel Aux Pressure",
    metric: "VALI Shield",
    detail: "Esophageal & gastric pressure for transdiaphragmatic assessment.",
  },
];

export function CinematicSpotlight() {
  const sectionRef = useRef<HTMLElement>(null);
  const deviceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      if (deviceRef.current) {
        gsap.fromTo(
          deviceRef.current,
          { scale: 0.82, y: 40, rotateX: 14, rotateY: -8, opacity: 0.45, transformPerspective: 1100 },
          {
            scale: 1,
            y: 0,
            rotateX: 0,
            rotateY: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              end: "center center",
              scrub: true,
            },
          }
        );
      }

      mm.add("(min-width: 1024px)", () => {
        gsap.from(".spotlight-left", {
          x: -36,
          opacity: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 62%",
            once: true,
          },
        });

        gsap.from(".spotlight-right", {
          x: 36,
          opacity: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 62%",
            once: true,
          },
        });
      });

      mm.add("(max-width: 1023px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(
          ".spotlight-left, .spotlight-right",
          sectionRef.current
        );
        gsap.set(cards, { y: 28, opacity: 0, scale: 0.95, rotateX: 16, transformPerspective: 900 });
        ScrollTrigger.batch(cards, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              scale: 1,
              rotateX: 0,
              duration: 0.65,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform",
            }),
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#090B10] via-[#0E121B] to-[#090B10] py-14 sm:py-20 lg:py-28 border-t border-white/10"
    >
      <div className="pointer-events-none absolute inset-0 clinical-grid-bg opacity-65" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6600]/12 blur-[140px] lg:h-[520px] lg:w-[520px]" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-10 lg:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF6600]">
            Hardware Spotlight • V8 ICU Ventilator
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl lg:text-5xl">
            Engineered Inside &amp; Out
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-12">
          {/* Left Callouts */}
          <div className="order-2 space-y-3.5 sm:space-y-4 lg:order-1 lg:col-span-3">
            {LEFT_CALLOUTS.map((c) => (
              <Tilt3DCard key={c.id} maxTilt={6} className="spotlight-left rounded-2xl">
                <div className="glass-panel rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-white">
                      {c.title}
                    </span>
                    <span className="shrink-0 font-mono text-xs font-semibold text-[#FF6600]">
                      {c.metric}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {c.detail}
                  </p>
                </div>
              </Tilt3DCard>
            ))}
          </div>

          {/* Center Scrub-Zoomed 3D Hardware Stage */}
          <div className="order-1 perspective-stage flex justify-center lg:order-2 lg:col-span-6">
            <div ref={deviceRef} className="w-full max-w-md will-change-transform">
              <Tilt3DCard maxTilt={8} className="rounded-3xl">
                <div className="relative flex h-[280px] w-full flex-col items-center justify-center rounded-3xl border border-white/25 bg-gradient-to-b from-white to-slate-100 p-5 shadow-[0_28px_80px_rgba(255,102,0,0.16)] sm:h-[340px] sm:p-6 lg:h-[440px]">
                  <Link
                    href="/products/v6-v8"
                    className="absolute right-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#090B10] px-3.5 py-1.5 font-mono text-xs font-medium text-white shadow-lg transition-colors hover:bg-[#FF6600]"
                  >
                    Full Specs
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Image
                    src="/images/models/v8.webp"
                    alt="COMEN V8 ICU Ventilator"
                    width={500}
                    height={460}
                    className="animate-float-3d max-h-[86%] w-auto object-contain"
                  />
                </div>
              </Tilt3DCard>
            </div>
          </div>

          {/* Right Callouts */}
          <div className="order-3 space-y-3.5 sm:space-y-4 lg:col-span-3">
            {RIGHT_CALLOUTS.map((c) => (
              <Tilt3DCard key={c.id} maxTilt={6} className="spotlight-right rounded-2xl">
                <div className="glass-panel rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-white">
                      {c.title}
                    </span>
                    <span className="shrink-0 font-mono text-xs font-semibold text-[#FF6600]">
                      {c.metric}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {c.detail}
                  </p>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
