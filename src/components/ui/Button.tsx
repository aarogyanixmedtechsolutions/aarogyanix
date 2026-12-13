import Link from "next/link";
import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "cyan" | "orange" | "outline-dark" | "outline-light";
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[#000066] text-white hover:bg-[#000088] shadow-[0_8px_24px_rgba(0,0,102,0.28)]",
  cyan: "bg-[#FF6600] text-white hover:bg-[#E65C00] font-semibold shadow-[0_8px_24px_rgba(255,102,0,0.3)]",
  orange:
    "bg-[#FF6600] text-white hover:bg-[#E65C00] font-semibold shadow-[0_8px_24px_rgba(255,102,0,0.3)]",
  "outline-dark":
    "border border-white/25 bg-white/5 text-white hover:bg-white/10 hover:border-[#FF6600]/60",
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
