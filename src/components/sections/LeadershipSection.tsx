"use client";

import { useRef } from "react";
import Image from "next/image";
import { Airflow, BlueprintFan } from "@/components/ui/BandMotion";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const ceo: { name: string; role: string; company: string; photo: string; years: number; statement: string; support: string } = {
  name: "Shoaib Iqbal Hussain",
  role: "Chief Executive Officer (CEO)",
  company: "Maxim Thermal Engineering",
  /** To add the photo: save it in public/images and set the path here, e.g. "/images/ceo.webp" (portrait, 4:5). */
  photo: "/images/ceo.webp",
  years: 12,
  statement: "Engineering excellence, from design to commissioning.",
  support: "Turnkey cooling systems with exceptional after-sales support.",
};

const SLANT = "[clip-path:polygon(14%_0,100%_0,86%_100%,0_100%)]";

/**
 * CEO profile band, shown between the first two solutions of the showcase.
 * Same background and blue edge shadows as SectionGap, and the same 200px height from 1024px up.
 * Narrower screens stack the text and grow only as much as the content needs.
 */
export function LeadershipSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const count = { v: 0 };
      const years = root.current?.querySelector("[data-ceo=years]");
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: "power3.out" } })
        .from("[data-ceo=fan]", { scale: 0.5, opacity: 0, duration: 1.4 }, 0)
        .from("[data-ceo=slab]", { xPercent: -130, opacity: 0, duration: 0.7 }, 0.1)
        .from("[data-ceo=photo]", { xPercent: -60, opacity: 0, duration: 0.8 }, 0.2)
        .from("[data-ceo=line]", { yPercent: 110, duration: 0.7, stagger: 0.1 }, 0.4)
        .from("[data-ceo=rule]", { scaleY: 0, duration: 0.6 }, 0.6)
        .from("[data-ceo=stat]", { opacity: 0, duration: 0.4 }, 0.7)
        .to(count, { v: ceo.years, duration: 1.3, ease: "power2.out", onUpdate: () => { if (years) years.textContent = String(Math.round(count.v)); } }, 0.7)
        .from("[data-ceo=word]", { opacity: 0.12, duration: 0.45, stagger: 0.12, ease: "none" }, 0.8)
        .from("[data-ceo=rest]", { opacity: 0, duration: 0.8 }, 1.5);
      // An observer rather than a ScrollTrigger: inside the pinned showcase the band is moved by transforms, not by scrolling.
      const seen = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          tl.play();
          seen.disconnect();
        },
        { threshold: 0.4 },
      );
      seen.observe(root.current!);
      return () => seen.disconnect();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="leadership-title"
      className="relative isolate flex items-center overflow-hidden bg-white py-8 md:py-11 lg:h-[200px] lg:py-0"
    >
      <div className="absolute -left-[70px] -top-[72px] -z-10 size-[330px] opacity-35 lg:left-[calc(var(--gutter)-104px)] lg:top-1/2 lg:-mt-[165px]">
        <div data-ceo="fan" className="size-full">
          <BlueprintFan className="size-full" />
        </div>
      </div>
      <Airflow />
      {/* Blue edge shadows, drawn above the fan so it sinks into the band */}
      <div aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0_10px_14px_-6px_rgb(8_120_201/0.6),inset_0_-10px_14px_-6px_rgb(8_120_201/0.6)] md:shadow-[inset_0_22px_28px_-10px_rgb(8_120_201/0.6),inset_0_-22px_28px_-10px_rgb(8_120_201/0.6)]" />

      <div className="container-x relative flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-0">
        <div className="flex flex-none items-center gap-4 xl:gap-5">
          <div className="relative h-[124px] w-[112px] flex-none lg:h-[136px] lg:w-[124px]">
            <span aria-hidden data-ceo="slab" className={`absolute inset-0 -translate-x-2 translate-y-2 bg-red ${SLANT}`} />
            <div data-ceo="photo" className={`absolute inset-0 bg-[#c9d6e3] ${SLANT}`}>
              <div className={`absolute inset-px bg-light ${SLANT}`}>
                {ceo.photo && <Image src={ceo.photo} alt={`${ceo.name}, ${ceo.role}`} fill sizes="124px" className="object-cover object-top" />}
              </div>
            </div>
          </div>
          <div>
            <h2 id="leadership-title" className="overflow-hidden text-navy">
              <span data-ceo="line" className="display block pr-[0.15em] text-[clamp(20px,1.75vw,31px)] !leading-[1.05]">
                {ceo.name.split(" ")[0]}
                <br />
                {ceo.name.split(" ").slice(1).join(" ")}
              </span>
            </h2>
            <div className="mt-2 overflow-hidden">
              <p data-ceo="line" className="label-head text-[13px] leading-snug text-red min-[400px]:text-[14px] xl:text-[15px]">{ceo.role}</p>
            </div>
            <div className="mt-0.5 overflow-hidden">
              <p data-ceo="line" className="text-[13px] text-[#25384d] xl:text-[14px]">{ceo.company}</p>
            </div>
          </div>
        </div>

        {/* Slanted rule, parallel to the red diagonals in the artwork below */}
        <span aria-hidden className="mx-[clamp(34px,2.9vw,60px)] hidden h-[116px] flex-none -skew-x-[24deg] lg:block">
          <span data-ceo="rule" className="block h-full w-[4px] origin-bottom bg-red" />
        </span>

        <div className="flex min-w-0 flex-1 items-center gap-5 lg:gap-[clamp(20px,2.8vw,56px)]">
          <p data-ceo="stat" className="flex-none text-center">
            <span className="display block text-[50px] !leading-[0.9] text-navy lg:text-[clamp(56px,4.8vw,84px)]">
              <span data-ceo="years" className="inline-block min-w-[1.45em] text-right tabular-nums">{ceo.years}</span>
              <span className="text-red">+</span>
            </span>
            <span className="label-head mt-2 block text-[12px] leading-tight text-navy lg:text-[13px]">Years of industry<br />experience</span>
          </p>

          <div className="min-w-0 flex-1">
            <p className="label-head text-[18px] leading-[1.2] text-balance text-navy md:text-[24px] lg:text-[clamp(20px,2vw,36px)]">
              <strong className="font-bold">
                {ceo.statement.split(" ").map((word, i) => (
                  <span key={i} data-ceo="word">{word} </span>
                ))}
              </strong>
            </p>
            <p data-ceo="rest" className="mt-2.5 max-w-[62ch] text-[14px] leading-normal text-pretty text-[#25384d] lg:max-xl:text-[13px] xl:text-[clamp(14px,1.02vw,18px)]">{ceo.support}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
