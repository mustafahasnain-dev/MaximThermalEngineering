"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { company } from "@/content/company";

/** Phone only: hot-to-cold reading line, and a Call / WhatsApp bar that knows which product is on screen. */
export function MobileBar() {
  const line = useRef<HTMLDivElement>(null);

  const [product, setProduct] = useState("");

  useEffect(() => {
    const paint = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      if (line.current) line.current.style.clipPath = `inset(0 ${100 - (room > 0 ? (window.scrollY / room) * 100 : 0)}% 0 0)`;
      // Slides stack on top of each other, so the one on show is the last to have passed mid-screen.
      const mid = window.innerHeight / 2;
      let name = "";
      document.querySelectorAll<HTMLElement>("[data-layer]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) name = el.dataset.name ?? "";
      });
      setProduct(name);
    };
    paint();
    window.addEventListener("scroll", paint, { passive: true });
    return () => window.removeEventListener("scroll", paint);
  }, []);

  return (
    <div className="md:hidden">
      <style>{`@media (max-width:767px){body{padding-bottom:64px}}@media (max-width:767px) and (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){[data-layer] img{animation:mx-zoom linear both;animation-timeline:view();animation-range:entry 0% cover 45%}}}@keyframes mx-zoom{from{scale:1.15}to{scale:1}}`}</style>
      <div ref={line} aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[4px] bg-[linear-gradient(90deg,#E31E24,#F07C1A_35%,#12A9C9_75%,#0B4F9C)] [clip-path:inset(0_100%_0_0)]" />
      <div className="fixed inset-x-0 bottom-0 z-[60] grid h-16 grid-cols-2 gap-2 border-t border-[#dbe4ee] bg-white p-2 shadow-[0_-6px_18px_rgb(6_24_44/0.18)]">
        <a href={company.phone.href} className="label-head flex items-center justify-center gap-2 bg-navy text-[14px] text-white">
          <Phone className="size-4" /> Call
        </a>
        <a href={`https://wa.me/${company.phone.whatsapp}${product ? `?text=${encodeURIComponent(`Hello Maxim, I would like a price for ${product}.`)}` : ""}`} target="_blank" rel="noopener noreferrer" className="label-head flex items-center justify-center gap-2 border-2 border-[#16A34A] bg-white text-[14px] text-navy">
          <MessageCircle className="size-5 flex-none text-[#16A34A]" />
          <span className="leading-tight">
            {product ? "Ask price" : "WhatsApp"}
            {product && <span className="block max-w-[118px] truncate text-[10px] font-medium normal-case not-italic">{product}</span>}
          </span>
        </a>
      </div>
    </div>
  );
}
