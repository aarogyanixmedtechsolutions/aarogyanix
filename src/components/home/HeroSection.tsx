"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Activity, ArrowRight, ShieldCheck } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useQuoteDrawer } from "@/components/products/QuoteDrawer";

const HERO_SYSTEMS = [
  {
    id: "v8",
    label: "ICU",
    title: "V8 ICU Ventilator",
    metric: "≥ 210 L/min • 18.5\" Detachable",
    image: "/images/products/v8-v5-v2-v3.webp",
    href: "/products/v8-v5-v2-v3",
  },
  {
    id: "ax900",
    label: "OT",
    title: "AX-900 Anesthesia",
    metric: "5 ml Min TV • < 65 ml/min Leak",
    image: "/images/products/ax-series-a7.webp",
    href: "/products/ax-series-a7",
  },
  {
    id: "k18",
    label: "PMS",
    title: "K18 Pro Monitor",
    metric: "27 ARR • 12 Plug-in Modules",
    image: "/images/products/k-pro-series.webp",
    href: "/products/k-pro-series",
  },
  {
    id: "bq80",
    label: "NICU",
    title: "BQ80 Radiant Warmer",
    metric: "4-in-1 ResusCare • 45 µW/cm²/nm",
    image: "/images/products/bq80.webp",
    href: "/products/bq80",
  },
];

export function HeroSection() {
  const { openQuote } = useQuoteDrawer();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SYSTEMS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-mask-line", {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power4.out",
        clearProps: "transform",
      });

      gsap.from(".hero-fade", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.2,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (stageRef.current) {
        gsap.to(stageRef.current, {
          y: -36,
          scale: 0.97,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      const wave = sectionRef.current?.querySelector(
        ".ecg-wave-path"
      ) as SVGPathElement | null;
      if (wave) {
        const length = wave.getTotalLength();
        gsap.set(wave, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(wave, {
          strokeDashoffset: 0,
          duration: 2.2,
          ease: "power1.inOut",
          repeat: -1,
          repeatDelay: 0.3,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = HERO_SYSTEMS[activeIdx];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#040712] clinical-grid-bg pt-14 pb-20 lg:pt-20 lg:pb-28"
    >
      {/* Shader-inspired Aurora Orbs */}
      <div className="aurora-orb-1 pointer-events-none absolute -top-36 right-[-5%] h-[560px] w-[560px] rounded-full bg-[#000066]/50 blur-[140px]" />
      <div className="aurora-orb-2 pointer-events-none absolute -bottom-36 -left-24 h-[460px] w-[460px] rounded-full bg-[#00D4FF]/20 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <div className="hero-fade">
            <Badge variant="cyan">
              <ShieldCheck className="h-3.5 w-3.5" />
              CE &amp; EN 1789 Certified Critical Care Portfolio
            </Badge>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="block overflow-hidden">
              <span className="hero-mask-line block">Precision Engineering</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-mask-line block">
                for Every{" "}
                <span className="bg-gradient-to-r from-[#00D4FF] to-emerald-400 bg-clip-text text-transparent">
                  Critical Breath
                </span>
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-mask-line block">&amp; Heartbeat</span>
            </span>
          </h1>

          <p className="hero-fade mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Integrated hospital ecosystems across{" "}
            <span className="font-medium text-white">
              Patient Monitoring, NICU, Operating Theatres, and ICU
            </span>
            —backed by 38 verified COMEN technical documents and HL7 interoperability.
          </p>

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-4">
            <Button href="/products" variant="cyan" className="px-6 py-3 text-base">
              Explore Equipment
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              onClick={() => openQuote()}
              variant="outline-dark"
              className="px-6 py-3 text-base"
            >
              Request Hospital Quote
            </Button>
          </div>

          <div className="hero-fade mt-10 rounded-xl border border-white/10 bg-[#0B1126]/70 p-4 backdrop-blur-md">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-[#00D4FF]" />
                ECG II • TELEMETRY STREAM
              </span>
              <span className="text-emerald-400">HR 68 BPM • SpO2 99%</span>
            </div>
            <svg viewBox="0 0 360 46" className="h-10 w-full overflow-visible" aria-hidden="true">
              <path
                className="ecg-wave-path"
                d="M0 26 L45 26 L55 20 L63 26 L75 26 L82 32 L90 6 L98 40 L106 26 L122 26 L132 18 L144 26 L195 26 L205 20 L213 26 L225 26 L232 32 L240 6 L248 40 L256 26 L272 26 L282 18 L294 26 L360 26"
                fill="none"
                stroke="#00D4FF"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Scroll-scrubbed 3D-perspective Product Stage */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="hero-fade lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-5 shadow-[0_32px_90px_rgba(0,0,0,0.65)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00D4FF]">
                  {current.label} Flagship System
                </p>
                <h2 className="font-display text-xl font-bold text-white">
                  {current.title}
                </h2>
              </div>
              <Link
                href={current.href}
                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-white transition-colors hover:border-[#00D4FF] hover:text-[#00D4FF]"
              >
                View Specs →
              </Link>
            </div>

            <div className="relative my-4 flex h-[320px] sm:h-[380px] items-center justify-center overflow-hidden rounded-2xl bg-white p-6">
              {HERO_SYSTEMS.map((sys, idx) => (
                <Image
                  key={sys.id}
                  src={sys.image}
                  alt={sys.title}
                  width={540}
                  height={420}
                  priority={idx === 0}
                  className={`absolute inset-0 m-auto max-h-[85%] w-auto object-contain p-4 transition-all duration-500 ease-out will-change-transform ${
                    idx === activeIdx
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-95 pointer-events-none"
                  }`}
                />
              ))}
              <span className="absolute bottom-3 left-3 z-10 rounded-full bg-[#040712]/90 px-3 py-1 font-mono text-[11px] text-[#00D4FF]">
                {current.metric}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {HERO_SYSTEMS.map((sys, idx) => (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
                    idx === activeIdx
                      ? "border-[#00D4FF] bg-[#00D4FF]/15 text-white"
                      : "border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="block font-mono text-[10px] text-[#00D4FF]">
                    {sys.label}
                  </span>
                  <span className="block truncate text-xs font-semibold">
                    {sys.title.split(" ")[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
