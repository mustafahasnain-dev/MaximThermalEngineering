"use client";

import { useRef } from "react";
import { ClipboardCheck, Factory, Handshake, Headset, type LucideIcon } from "lucide-react";
import { Airflow, BlueprintFan } from "@/components/ui/BandMotion";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const strengths: { icon: LucideIcon; lines: [string, string] }[] = [
  { icon: Handshake, lines: ["Trusted", "Engineering Partner"] },
  { icon: Factory, lines: ["Complete", "Turnkey Solutions"] },
  { icon: ClipboardCheck, lines: ["Thousands of", "Successful Projects"] },
  { icon: Headset, lines: ["Exceptional", "After-Sales Service"] },
];

/**
 * White band under the product banner: Maxim's four key strengths, with the same motion as the CEO band.
 * Same background, blue edge shadows and 200px desktop height as SectionGap.
 * Phones: 2×2 grid. Tablets: icon above text. From 1280px: icon beside text.
 */
export function StrengthsStrip() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
      tl.from("[data-st=fan]", { scale: 0.5, opacity: 0, duration: 1.4 }, 0);
      // One strength after another: divider, icon drawn stroke by stroke, then the two lines rise.
      gsap.utils.toArray<HTMLElement>("[data-st=item]").forEach((item, i) => {
        const at = 0.25 + i * 0.35;
        const strokes = gsap.utils.toArray<SVGGeometryElement>(item.querySelectorAll("svg *"));
        const rule = item.querySelector("[data-st=rule]");
        if (rule) tl.from(rule, { scaleY: 0, duration: 0.6 }, at);
        tl.from(item.querySelector("svg"), { opacity: 0, scale: 0.7, duration: 0.5 }, at)
          .fromTo(
            strokes,
            { strokeDasharray: (_, el: SVGGeometryElement) => el.getTotalLength() + 1, strokeDashoffset: (_, el: SVGGeometryElement) => el.getTotalLength() + 1 },
            { strokeDashoffset: 0, duration: 0.9, stagger: 0.08, ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset" },
            at,
          )
          .from(item.querySelectorAll("[data-st=line]"), { yPercent: 115, duration: 0.7, stagger: 0.1 }, at + 0.2);
      });

      const seen = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          tl.timeScale(2.2).play();
          seen.disconnect();
        },
        { threshold: 0.15 },
      );
      seen.observe(root.current!);
      return () => seen.disconnect();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-label="Why clients choose Maxim"
      className="relative isolate flex items-center overflow-hidden bg-white py-6 md:h-[200px] md:py-0"
    >
      <div className="absolute -left-[110px] -top-[90px] -z-10 size-[330px] opacity-35 md:top-1/2 md:-mt-[165px] lg:left-[calc(var(--gutter)-135px)]">
        <div data-st="fan" className="size-full">
          <BlueprintFan className="size-full" />
        </div>
      </div>
      <Airflow />
      {/* Blue edge shadows, drawn above the fan so it sinks into the band */}
      <div aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0_10px_14px_-6px_rgb(8_120_201/0.6),inset_0_-10px_14px_-6px_rgb(8_120_201/0.6)] md:shadow-[inset_0_22px_28px_-10px_rgb(8_120_201/0.6),inset_0_-22px_28px_-10px_rgb(8_120_201/0.6)]" />

      <ul className="container-x relative grid grid-cols-2 md:grid-cols-4">
        {strengths.map(({ icon: StrengthIcon, lines }, i) => (
          <li
            key={lines.join(" ")}
            data-st="item"
            className={`relative flex flex-col items-center gap-3 border-navy/20 py-5 text-center md:py-1 xl:flex-row xl:justify-center xl:gap-[clamp(10px,0.95vw,18px)] xl:py-3 xl:text-left ${i > 1 ? "border-t md:border-t-0" : ""}`}
          >
            {i > 0 && <span aria-hidden data-st="rule" className={`absolute inset-y-0 left-0 w-px bg-navy/20 ${i === 2 ? "max-md:hidden" : ""}`} />}
            <StrengthIcon aria-hidden strokeWidth={1.6} className="size-11 flex-none text-red md:size-12 xl:size-[clamp(42px,3.4vw,64px)]" />
            <strong className="label-head text-[clamp(12.5px,3.9vw,20px)] font-bold leading-[1.2] text-navy md:text-[clamp(15px,1.95vw,21px)] xl:text-[clamp(19px,1.54vw,30px)]">
              {lines.map((line) => (
                <span key={line} className="-mb-[0.15em] block overflow-hidden pb-[0.15em]">
                  <span data-st="line" className="block">{line} </span>
                </span>
              ))}
            </strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
