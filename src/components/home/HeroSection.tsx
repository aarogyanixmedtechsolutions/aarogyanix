"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Activity, ArrowRight, ShieldCheck } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";
import { useQuoteDrawer } from "@/components/products/QuoteDrawer";

const HERO_SYSTEMS = [
  {
    id: "v8",
    label: "ICU",
    title: "V8 ICU Ventilator",
    metric: "≥ 210 L/min • 18.5\" Detachable",
    image: "/images/models/v8.webp",
    href: "/products/v6-v8",
  },
  {
    id: "ax900",
    label: "OT",
    title: "AX-900 Anesthesia",
    metric: "5 ml Min TV • < 65 ml/min Leak",
    image: "/images/models/ax-900.webp",
    href: "/products/ax-900",
  },
  {
    id: "k18",
    label: "PMS",
    title: "K18 Pro Monitor",
    metric: "27 ARR • 12 Plug-in Modules",
    image: "/images/models/k18-pro.webp",
    href: "/products/k-pro-series",
  },
  {
    id: "bq80",
    label: "NICU",
    title: "BQ80 Radiant Warmer",
    metric: "4-in-1 ResusCare • 45 µW/cm²/nm",
    image: "/images/models/bq80.webp",
    href: "/products/bq80-bq20",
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
        gsap.fromTo(
          stageRef.current,
          { rotateX: 8, rotateY: -6, transformPerspective: 1100 },
          {
            rotateX: -4,
            rotateY: 4,
            y: -28,
            scale: 0.97,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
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
      className="relative overflow-hidden bg-[#090B10] clinical-grid-bg pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-20 lg:pb-28"
    >
      {/* Subtle Ambient Orbs (reduced blue, warm orange + slate glow) */}
      <div className="aurora-orb-1 pointer-events-none absolute -top-36 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#FF6600]/14 blur-[140px] lg:h-[520px] lg:w-[520px]" />
      <div className="aurora-orb-2 pointer-events-none absolute -bottom-36 -left-24 h-[380px] w-[380px] rounded-full bg-[#000066]/25 blur-[130px] lg:h-[460px] lg:w-[460px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <div className="hero-fade">
            <Badge variant="cyan">
              <ShieldCheck className="h-3.5 w-3.5" />
              CE &amp; EN 1789 Certified Critical Care
            </Badge>
          </div>

          <h1 className="mt-5 font-display text-[2.25rem] font-bold leading-[1.03] tracking-tight text-white sm:mt-6 sm:text-5xl lg:text-6xl">
            <span className="block overflow-hidden">
              <span className="hero-mask-line block">Precision Engineering</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-mask-line block">
                for Every{" "}
                <span className="bg-gradient-to-r from-[#FF6600] to-amber-400 bg-clip-text text-transparent">
                  Critical Breath
                </span>
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-mask-line block">&amp; Heartbeat</span>
            </span>
          </h1>

          <p className="hero-fade mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:mt-6 sm:text-lg">
            Integrated hospital ecosystems across{" "}
            <span className="font-medium text-white">
              Patient Monitoring, NICU, Operating Theatres, and ICU
            </span>
            —backed by 38 verified COMEN technical documents and HL7 interoperability.
          </p>

          <div className="hero-fade mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button href="/products" variant="cyan" className="w-full justify-center px-6 py-3 text-sm sm:w-auto sm:text-base">
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              onClick={() => openQuote()}
              variant="outline-dark"
              className="w-full justify-center px-6 py-3 text-sm sm:w-auto sm:text-base"
            >
              Request Hospital Quote
            </Button>
          </div>

          <div className="hero-fade glass-panel mt-7 rounded-2xl p-3.5 sm:mt-10 sm:p-4">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-slate-400 sm:text-[11px]">
              <span className="inline-flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-[#FF6600]" />
                ECG II • TELEMETRY STREAM
              </span>
              <span className="text-emerald-400">HR 68 BPM • SpO2 99%</span>
            </div>
            <svg viewBox="0 0 360 46" className="h-9 w-full overflow-visible sm:h-10" aria-hidden="true">
              <path
                className="ecg-wave-path"
                d="M0 26 L45 26 L55 20 L63 26 L75 26 L82 32 L90 6 L98 40 L106 26 L122 26 L132 18 L144 26 L195 26 L205 20 L213 26 L225 26 L232 32 L240 6 L248 40 L256 26 L272 26 L282 18 L294 26 L360 26"
                fill="none"
                stroke="#FF6600"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Interactive 3D Glass Product Stage */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="hero-fade perspective-stage lg:col-span-6"
        >
          <Tilt3DCard maxTilt={6} className="rounded-3xl">
            <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF6600]">
                    {current.label} Flagship System
                  </p>
                  <h2 className="font-display text-lg font-bold text-white sm:text-xl">
                    {current.title}
                  </h2>
                </div>
                <Link
                  href={current.href}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white transition-colors hover:border-[#FF6600] hover:text-[#FF6600] sm:text-xs"
                >
                  View Specs →
                </Link>
              </div>

              <div className="relative my-3.5 flex h-[250px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-white to-slate-100 p-4 shadow-inner sm:my-4 sm:h-[360px] sm:p-6">
                {HERO_SYSTEMS.map((sys, idx) => (
                  <Image
                    key={sys.id}
                    src={sys.image}
                    alt={sys.title}
                    width={540}
                    height={420}
                    priority={idx === 0}
                    className={`animate-float-3d absolute inset-0 m-auto max-h-[84%] w-auto object-contain p-3 transition-all duration-500 ease-out will-change-transform sm:p-4 ${
                      idx === activeIdx
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-95 pointer-events-none"
                    }`}
                  />
                ))}
                <span className="absolute bottom-2.5 left-2.5 z-10 rounded-full border border-white/15 bg-[#090B10]/85 px-2.5 py-1 font-mono text-[10px] text-[#FF6600] backdrop-blur-md sm:bottom-3 sm:left-3 sm:px-3 sm:text-[11px]">
                  {current.metric}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {HERO_SYSTEMS.map((sys, idx) => (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
                      idx === activeIdx
                        ? "border-[#FF6600] bg-[#FF6600]/15 text-white shadow-[0_0_20px_rgba(255,102,0,0.2)]"
                        : "border-white/10 bg-white/[0.04] text-slate-400 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="block font-mono text-[10px] text-[#FF6600]">
                      {sys.label}
                    </span>
                    <span className="block truncate text-xs font-semibold">
                      {sys.title.split(" ")[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}
