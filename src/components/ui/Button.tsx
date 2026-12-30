import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "outline-light" | "link";

const base =
  "group inline-flex items-center justify-center gap-2.5 font-[family-name:var(--font-head)] font-extrabold italic uppercase tracking-[0.04em] whitespace-nowrap transition-[background,color,border-color,box-shadow,transform] duration-200 active:translate-y-px";

const variants: Record<Variant, string> = {
  primary:
    "min-h-[50px] px-6 text-[13.5px] bg-red text-white border-2 border-red hover:bg-red-dark hover:border-red-dark hover:shadow-[0_10px_24px_-12px_rgb(227_30_36/0.8)]",
  outline: "min-h-[50px] px-6 text-[13.5px] border-2 border-navy text-navy hover:bg-navy hover:text-white",
  "outline-light": "min-h-[50px] px-6 text-[13.5px] border-2 border-white/70 text-white hover:bg-white hover:text-navy",
  link: "text-[13px] text-navy border-b-2 border-blue pb-0.5 hover:text-red hover:border-red",
};

interface Props extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}

export function Button({ variant = "primary", arrow = false, className = "", children, ...rest }: Props) {
  return (
    <Link className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
      {arrow && <ArrowRight className="size-[18px] transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2.2} aria-hidden />}
    </Link>
  );
}

export const buttonClass = (variant: Variant = "primary") => `${base} ${variants[variant]}`;
