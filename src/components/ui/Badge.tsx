import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "cyan" | "emerald" | "navy" | "slate" | "amber";
  className?: string;
}

const VARIANTS: Record<NonNullable<BadgeProps["variant"]>, string> = {
  cyan: "bg-[#00D4FF]/10 text-[#00D4FF] border-[#00D4FF]/30",
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  navy: "bg-[#000066]/10 text-[#000066] border-[#000066]/25",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
  amber: "bg-amber-500/10 text-amber-600 border-amber-500/30",
};

export function Badge({ children, variant = "cyan", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
