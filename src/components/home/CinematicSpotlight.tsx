"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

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
          { scale: 0.78, y: 48, opacity: 0.4 },
          {
            scale: 1,
            y: 0,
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
        gsap.set(cards, { y: 28, opacity: 0, scale: 0.96 });
        ScrollTrigger.batch(cards, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.6,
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
      className="relative overflow-hidden bg-gradient-to-b from-[#03061A] via-[#070D2E] to-[#03061A] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="pointer-events-none absolute inset-0 clinical-grid-bg opacity-70" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6600]/15 blur-[140px]" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center lg:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF6600]">
            Hardware Spotlight • V8 ICU Ventilator
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Engineered Inside &amp; Out
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Left Callouts */}
          <div className="order-2 space-y-4 lg:order-1 lg:col-span-3">
            {LEFT_CALLOUTS.map((c) => (
              <div
                key={c.id}
                className="spotlight-left rounded-2xl border border-white/15 bg-[#03061A]/85 p-5 backdrop-blur-xl shadow-2xl"
              >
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
            ))}
          </div>

          {/* Center Scrub-Zoomed Hardware Stage */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-6">
            <div
              ref={deviceRef}
              className="relative flex h-[340px] w-full max-w-md flex-col items-center justify-center rounded-3xl border border-white/20 bg-white p-6 shadow-[0_32px_90px_rgba(0,212,255,0.2)] will-change-transform lg:h-[440px]"
            >
              <Link
                href="/products/v8"
                className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#000066] px-3.5 py-1.5 font-mono text-xs font-medium text-white shadow-lg hover:bg-[#000088]"
              >
                Full Specs
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Image
                src="/images/models/v8.webp"
                alt="COMEN V8 ICU Ventilator"
                width={500}
                height={460}
                className="max-h-[88%] w-auto object-contain"
              />
            </div>
          </div>

          {/* Right Callouts */}
          <div className="order-3 space-y-4 lg:col-span-3">
            {RIGHT_CALLOUTS.map((c) => (
              <div
                key={c.id}
                className="spotlight-right rounded-2xl border border-white/15 bg-[#03061A]/85 p-5 backdrop-blur-xl shadow-2xl"
              >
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
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
