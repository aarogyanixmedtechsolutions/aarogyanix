"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const STATEMENT =
  "In critical care, every millisecond and every milliliter matters. AarogyaNIX engineers unified ICU, OT, NICU, and monitoring ecosystems built for zero-compromise clinical precision.";

export function ClinicalManifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const words = STATEMENT.split(" ");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const wordEls = gsap.utils.toArray<HTMLElement>(
        ".manifesto-word",
        sectionRef.current
      );
      gsap.set(wordEls, { opacity: 0.14 });
      gsap.to(wordEls, {
        opacity: 1,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 55%",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#040712] py-20 lg:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-[#00D4FF]">
          Clinical Philosophy
        </p>
        <p className="font-display text-3xl font-bold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-5xl">
          {words.map((word, idx) => (
            <span key={`${word}-${idx}`} className="manifesto-word inline-block mr-[0.28em]">
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
