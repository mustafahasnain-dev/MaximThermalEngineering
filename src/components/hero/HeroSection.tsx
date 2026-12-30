"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const HEADLINE = ["Industrial cooling,", "designed and built"];

export function HeroSection({ children }: { children?: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  // Muted autoplay with retries (some browsers defer autoplay until interaction).
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    const play = () => {
      if (v.paused) v.play().catch(() => undefined);
    };
    play();
    v.addEventListener("canplay", play, { once: true });
    const events = ["pointerdown", "touchstart", "scroll", "keydown"] as const;
    events.forEach((ev) => window.addEventListener(ev, play, { once: true, passive: true }));
    return () => {
      v.removeEventListener("canplay", play);
      events.forEach((ev) => window.removeEventListener(ev, play));
    };
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-hero='line']", { yPercent: 105, opacity: 0, duration: 0.8, stagger: 0.09 })
        .from("[data-hero='lead']", { opacity: 0, y: 18, duration: 0.6 }, "-=0.45");

      // Gentle parallax on the video layer, desktop only.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 861px)", () => {
        gsap.to("[data-hero='media']", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Introduction" className="relative isolate flex flex-col overflow-hidden bg-light min-[861px]:min-h-[min(calc(100svh-76px),880px)] lg:!min-h-[min(100svh,956px)]">
      {/* Media layer */}
      <div className="relative h-[clamp(240px,58vw,420px)] overflow-hidden bg-[#cfd7df] min-[861px]:absolute min-[861px]:inset-0 min-[861px]:-z-10 min-[861px]:h-auto">
        <div data-hero="media" className="absolute inset-y-[-6%] inset-x-0 will-change-transform">
          <Image
            src="/videos/hero-poster-1600.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[60%_50%]"
          />
          {!videoFailed && (
            <video
              ref={video}
              className="absolute inset-0 size-full object-cover object-[60%_50%]"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/videos/hero-poster-1600.webp"
              aria-hidden
              onError={() => setVideoFailed(true)}
            >
              <source src="/videos/hero-section-video.mp4" type="video/mp4" onError={() => setVideoFailed(true)} />
            </video>
          )}
        </div>
        {/* Readability fades */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,var(--color-light)_0%,rgb(243_246_249/0)_28%)] min-[861px]:bg-[linear-gradient(90deg,rgb(243_246_249/0.97)_0%,rgb(243_246_249/0.9)_28%,rgb(243_246_249/0.55)_42%,rgb(243_246_249/0)_58%)]"
        />
      </div>
      <div aria-hidden className="grid-texture pointer-events-none absolute inset-0 -z-[5] [mask-image:linear-gradient(90deg,#000_0,#000_30%,transparent_55%)] max-[860px]:hidden" />

      {/* Copy */}
      <div className="container-x relative flex flex-1 items-center pb-7 pt-2 min-[861px]:pb-8 min-[861px]:pt-[clamp(40px,6vh,72px)] lg:!pt-[calc(78px+clamp(40px,6vh,72px))]">
        <div className="w-full min-[861px]:w-[58%] xl:w-[min(53%,720px)]">
          <h1 className="display mb-6 text-[clamp(38px,4.15vw,68px)] max-md:text-[clamp(25px,7.4vw,38px)] text-navy" aria-label="Industrial cooling, designed and built in Pakistan">
            {HEADLINE.map((w) => (
              <span key={w} className="block overflow-hidden pr-[0.08em]" aria-hidden>
                <span data-hero="line" className="inline-block">{w}</span>
              </span>
            ))}
            <span className="block overflow-hidden pr-[0.08em]" aria-hidden>
              <span data-hero="line" className="inline-block text-red">in Pakistan</span>
            </span>
          </h1>
          <p data-hero="lead" className="mb-8 max-w-[44ch] text-[clamp(15px,1.25vw,18px)] leading-relaxed text-[#25384d]">
            Custom-designed radiators, heat exchangers and thermal solutions for power, process and industrial applications.
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}
