"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

interface Props {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}

/** Tweens a number to `value` whenever it changes. */
export function CounterAnimation({ value, decimals = 0, suffix = "", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef({ v: value });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (n: number) =>
      n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
    if (prefersReducedMotion()) {
      shown.current.v = value;
      el.textContent = fmt(value);
      return;
    }
    const tween = gsap.to(shown.current, {
      v: value,
      duration: 0.45,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = fmt(shown.current.v);
      },
    });
    return () => {
      tween.kill();
    };
  }, [value, decimals, suffix]);

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix}
    </span>
  );
}
