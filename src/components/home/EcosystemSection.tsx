"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Cpu, Network, MonitorSmartphone, Server } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";

const NODES = [
  {
    icon: Cpu,
    title: "Bedside Devices",
    detail: "V8/V5 Ventilators, K18 Pro Monitors, MX8900 Infusion Workstations",
  },
  {
    icon: Network,
    title: "KLink & HL7 Gateway",
    detail: "Unified physiological waveform & alarm aggregation",
  },
  {
    icon: MonitorSmartphone,
    title: "eCenter-CMS & OB",
    detail: "Multi-bed central nursing station & mobile clinician viewer",
  },
  {
    icon: Server,
    title: "Hospital HIS / EMR / PACS",
    detail: "Bidirectional HL7 & DICOM Worklist integration",
  },
];

export function EcosystemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const nodes = gsap.utils.toArray<HTMLElement>(".eco-node", sectionRef.current);
      gsap.set(nodes, { y: 28, opacity: 0, rotateX: 16, transformPerspective: 900 });
      ScrollTrigger.batch(nodes, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform",
          }),
      });

      if (bannerRef.current) {
        gsap.fromTo(
          bannerRef.current.querySelectorAll(".parallax-suite"),
          { scale: 1.08, y: 20 },
          {
            scale: 1,
            y: -12,
            ease: "none",
            scrollTrigger: {
              trigger: bannerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#090B10] clinical-grid-bg py-14 sm:py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interoperability"
          title="Seamless Hospital Data Ecosystem"
          subtitle="From pre-hospital ambulance transport (K1, V1, EV5) to ICU bedside and central nursing stations via HL7 and DICOM."
          theme="dark"
          align="center"
        />

        <div
          ref={bannerRef}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <div className="relative h-60 sm:h-72 overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/images/products/hero-or.webp"
              alt="Comprehensive Operating Room Solution"
              fill
              className="parallax-suite object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/30 to-transparent" />
            <div className="absolute bottom-4 left-5">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#FF6600]">
                Turnkey Suite 01
              </span>
              <p className="font-display text-xl font-bold text-white">
                Comprehensive Operating Theatre
              </p>
            </div>
          </div>

          <div className="relative h-60 sm:h-72 overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/images/products/hero-icu.webp"
              alt="Comprehensive ICU Solution"
              fill
              className="parallax-suite object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/30 to-transparent" />
            <div className="absolute bottom-4 left-5">
              <span className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">
                Turnkey Suite 02
              </span>
              <p className="font-display text-xl font-bold text-white">
                Comprehensive ICU &amp; Central Monitoring
              </p>
            </div>
          </div>
        </div>

        <div className="perspective-stage mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
          {NODES.map((node, idx) => {
            const Icon = node.icon;
            return (
              <Tilt3DCard key={node.title} maxTilt={6} className="eco-node rounded-2xl">
                <div className="glass-panel relative h-full rounded-2xl p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF6600]/15 text-[#FF6600] border border-[#FF6600]/25">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white sm:mt-5">
                    {node.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400 sm:mt-2">
                    {node.detail}
                  </p>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
