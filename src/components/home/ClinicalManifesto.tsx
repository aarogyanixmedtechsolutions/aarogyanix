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
      gsap.set(wordEls, { opacity: 0.16, rotateX: 22, transformPerspective: 800 });
      gsap.to(wordEls, {
        opacity: 1,
        rotateX: 0,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          end: "bottom 58%",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#090B10] py-14 sm:py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-[#FF6600] sm:mb-6">
          Clinical Philosophy
        </p>
        <p className="font-display text-2xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl">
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
