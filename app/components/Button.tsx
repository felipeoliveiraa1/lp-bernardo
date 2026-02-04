import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "cta" | "secondary" | "outline";
  className?: string;
}

export function Button({
  children,
  variant = "cta",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center px-6 py-3 font-semibold uppercase tracking-wide transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-white/30 rounded";

  const variants = {
    cta:
      "bg-gradient-to-r from-[#1A8700] to-[#44CC00] text-white shadow-lg",
    secondary: "bg-[#181009] text-white border border-white/20",
    outline: "border-2 border-[#44CC00] text-[#44CC00] bg-transparent",
  };

  return (
    <button
      type="button"
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
