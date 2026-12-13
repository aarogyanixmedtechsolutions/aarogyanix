import Link from "next/link";
import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "cyan" | "outline-dark" | "outline-light";
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[#000066] text-white hover:bg-[#000088] shadow-[0_8px_24px_rgba(0,0,102,0.28)]",
  cyan: "bg-[#00D4FF] text-[#040712] hover:bg-[#38E0FF] font-semibold shadow-[0_8px_24px_rgba(0,212,255,0.25)]",
  "outline-dark":
    "border border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/40",
  "outline-light":
    "border border-slate-300 bg-white text-slate-900 hover:border-[#000066] hover:text-[#000066]",
};

export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
}: ButtonProps) {
  const base = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer ${VARIANT_CLASSES[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={base}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={base}>
      {children}
    </button>
  );
}
