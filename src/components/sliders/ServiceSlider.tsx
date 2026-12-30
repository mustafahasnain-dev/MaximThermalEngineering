"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import type { Service } from "@/types/content";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const AUTOPLAY_MS = 7000;
const pad = (n: number) => String(n).padStart(2, "0");

interface Props {
  services: Service[];
  /** Render the section heading controls (counter + arrows) into this slot. */
  heading: React.ReactNode;
}

/**
 * Full-width, one-at-a-time service carousel.
 * Embla handles drag/swipe/loop; GSAP animates slide content; a rAF timer drives autoplay + progress.
 */
export function ServiceSlider({ services, heading }: Props) {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "start", duration: 32 });
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const region = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const state = useRef({ elapsed: 0, hover: false, focus: false, visible: false, pausedUntil: 0 });
  const total = services.length;
  const active = services[index];


  const userPause = useCallback((ms = 15000) => {
    state.current.pausedUntil = performance.now() + ms;
    state.current.elapsed = 0;
  }, []);

  // Sync index + animate incoming slide content.
  useEffect(() => {
    if (!embla) return;
    const onSelect = () => {
      const i = embla.selectedScrollSnap();
      setIndex(i);
      state.current.elapsed = 0;
      if (prefersReducedMotion()) return;
      const slide = embla.slideNodes()[i];
      gsap.fromTo(
        slide.querySelectorAll("[data-anim]"),
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: "power3.out", delay: 0.1, overwrite: true },
      );
      gsap.fromTo(slide.querySelector("[data-img]"), { scale: 1.07 }, { scale: 1, duration: 1.2, ease: "power3.out", overwrite: true });
    };
    const onPointer = () => userPause();
    embla.on("select", onSelect);
    embla.on("pointerDown", onPointer);
    return () => {
      embla.off("select", onSelect);
      embla.off("pointerDown", onPointer);
    };
  }, [embla, userPause]);

  // Autoplay + progress bar.
  useEffect(() => {
    if (!embla) return;
    let raf = 0;
    let last = 0;
    const reduced = prefersReducedMotion(); // no autoplay when the user prefers reduced motion
    const tick = (t: number) => {
      const s = state.current;
      const dt = last ? t - last : 0;
      last = t;
      const paused = stopped || reduced || s.hover || s.focus || !s.visible || document.hidden || t < s.pausedUntil;
      if (!paused) {
        s.elapsed += dt;
        if (s.elapsed >= AUTOPLAY_MS) {
          s.elapsed = 0;
          embla.scrollNext();
        }
      }
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(s.elapsed / AUTOPLAY_MS, 1)})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [embla, stopped]);

  // Only autoplay while visible.
  useEffect(() => {
    const el = region.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (state.current.visible = e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (dir: "prev" | "next" | number) => {
    if (!embla) return;
    if (dir === "prev") embla.scrollPrev();
    else if (dir === "next") embla.scrollNext();
    else embla.scrollTo(dir);
    userPause();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).matches("input,textarea,select")) return;
    const map: Record<string, () => void> = {
      ArrowRight: () => go("next"),
      ArrowLeft: () => go("prev"),
      Home: () => go(0),
      End: () => go(total - 1),
    };
    if (map[e.key]) {
      e.preventDefault();
      map[e.key]();
    }
  };

  const Controls = (
    <div className="flex items-center gap-4 max-[780px]:w-full">
      <div aria-live="polite" className="display mr-auto min-w-20 text-[26px] transition-colors duration-500 min-[781px]:mr-0 min-[781px]:text-right" style={{ color: active.accent }}>
        {pad(index + 1)}
        <span className="text-lg text-[#9AA8B6]">/{pad(total)}</span>
      </div>
      <button type="button" onClick={() => go("prev")} aria-label="Previous solution" className="grid size-[50px] place-items-center border-[1.5px] border-line bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white">
        <ArrowLeft className="size-5" strokeWidth={2} />
      </button>
      <button type="button" onClick={() => go("next")} aria-label="Next solution" className="grid size-[50px] place-items-center border-[1.5px] border-line bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white">
        <ArrowRight className="size-5" strokeWidth={2} />
      </button>
    </div>
  );

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-11 min-[1101px]:flex-nowrap" data-reveal>
        {heading}
        {Controls}
      </div>

      <div
        ref={region}
        role="region"
        aria-roledescription="carousel"
        aria-label="Engineering solutions — use the left and right arrow keys to navigate"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseEnter={() => (state.current.hover = true)}
        onMouseLeave={() => (state.current.hover = false)}
        onFocus={() => (state.current.focus = true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) state.current.focus = false;
        }}
        className="outline-none focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-blue"
        data-reveal
      >
        <div ref={emblaRef} className="cursor-grab overflow-hidden bg-white shadow-[var(--shadow-panel)] active:cursor-grabbing">
          <div className="flex touch-pan-y">
            {services.map((s, i) => (
              <Slide key={s.slug} service={s} i={i} total={total} active={i === index} />
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 min-[781px]:flex-nowrap min-[781px]:gap-6">
          <div aria-hidden className="relative h-[3px] flex-[1_1_100%] overflow-hidden bg-[#D3DCE5] min-[781px]:flex-[0_0_160px]">
            <span ref={bar} className="absolute inset-0 origin-left scale-x-0" style={{ background: active.accent }} />
          </div>
          <div role="tablist" aria-label="Choose a solution" className="flex flex-1 flex-nowrap justify-between gap-0 min-[781px]:flex-wrap min-[781px]:justify-start min-[781px]:gap-1">
            {services.map((s, i) => {
              const sel = i === index;
              return (
                <button
                  key={s.slug}
                  type="button"
                  role="tab"
                  aria-selected={sel}
                  aria-controls={`slide-${s.slug}`}
                  aria-label={s.shortName}
                  tabIndex={sel ? 0 : -1}
                  onClick={() => go(i)}
                  className={`label-head relative flex min-w-[30px] items-center justify-center gap-2 px-1 py-3 text-xs transition-colors min-[781px]:px-2.5 min-[781px]:py-2.5 ${sel ? "text-navy" : "text-[#7A8A9B] hover:text-navy"}`}
                >
                  <b className="font-black">{pad(i + 1)}</b>
                  {sel && <span className="hidden font-bold xl:inline">{s.shortName}</span>}
                  <span aria-hidden className={`absolute inset-x-1 bottom-0.5 h-0.5 origin-left transition-transform duration-300 min-[781px]:inset-x-2.5 ${sel ? "scale-x-100" : "scale-x-0"}`} style={{ background: s.accent }} />
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setStopped((v) => !v);
              state.current.elapsed = 0;
              state.current.pausedUntil = 0;
            }}
            aria-pressed={stopped}
            aria-label={stopped ? "Start automatic slide rotation" : "Pause automatic slide rotation"}
            className="ml-auto inline-flex items-center gap-2 px-1.5 py-2 text-xs font-bold uppercase tracking-[0.06em] text-muted hover:text-navy"
          >
            {stopped ? <Play className="size-4" strokeWidth={2} /> : <Pause className="size-4" strokeWidth={2} />}
            <span className="max-[780px]:hidden">{stopped ? "Play" : "Pause"}</span>
          </button>
        </div>
      </div>
    </>
  );
}

function Slide({ service: s, i, total, active }: { service: Service; i: number; total: number; active: boolean }) {
  const href = s.slug === "waste-heat-recovery" ? "/waste-heat-recovery" : `/solutions/${s.slug}`;
  return (
    <article
      id={`slide-${s.slug}`}
      role="group"
      aria-roledescription="slide"
      aria-label={`${i + 1} of ${total}: ${s.shortName}`}
      aria-hidden={!active}
      inert={!active}
      className="flex min-w-0 flex-[0_0_100%] flex-col"
    >
      <div className="grid flex-1 min-[781px]:grid-cols-[44fr_56fr] min-[1101px]:min-h-[500px]">
        <div className="flex flex-col justify-start px-[clamp(24px,3.4vw,52px)] py-[clamp(28px,3.6vw,52px)] min-[781px]:justify-center">
          <div data-anim className="label-head mb-3.5 flex items-center gap-3 text-[13px] tracking-[0.08em] text-muted">
            <b className="text-[15px]" style={{ color: s.accent }}>{pad(i + 1)}</b>/ {pad(total)}
            <span className="h-[3px] w-[46px]" style={{ background: s.accent }} />
          </div>
          <h3 data-anim className="display mb-4 text-[clamp(34px,4vw,58px)] text-navy">
            {s.title[0]}
            <span className="block" style={{ color: s.accent }}>{s.title[1]}</span>
          </h3>
          <p data-anim className="mb-6 max-w-[46ch] text-[15.5px] leading-relaxed text-muted">{s.summary}</p>
          <ul data-anim className={`mb-7 grid gap-x-5.5 min-[781px]:grid-cols-2 ${s.features.length > 4 ? "gap-y-3" : "gap-y-3 min-[781px]:gap-y-4"}`}>
            {s.features.map((f) => (
              <li key={f.label} className="group flex items-center gap-3 font-[family-name:var(--font-head)] text-[13.5px] font-bold italic leading-tight">
                <span className="grid size-[42px] flex-none place-items-center rounded-full border-[1.5px] border-navy transition-colors group-hover:border-[var(--a)] group-hover:text-[var(--a)]" style={{ "--a": s.accent } as React.CSSProperties}>
                  <Icon name={f.icon} className="size-[21px]" />
                </span>
                {f.label}
              </li>
            ))}
          </ul>
          <div data-anim className="flex flex-wrap items-center gap-6">
            <Button href={href} arrow draggable={false}>
              {s.slug === "waste-heat-recovery" ? "Try the Calculator" : "Learn More"}
            </Button>
            <Button href="/solutions" variant="link" draggable={false}>All Solutions</Button>
          </div>
        </div>

        <div
          className={`relative overflow-hidden max-[780px]:order-first max-[780px]:aspect-[16/10] ${s.imageType === "cutout" ? "grid-texture bg-white" : "bg-light"}`}
        >
          <span aria-hidden className="absolute z-[3] max-[780px]:inset-x-0 max-[780px]:bottom-0 max-[780px]:h-1 min-[781px]:inset-y-0 min-[781px]:left-0 min-[781px]:w-1" style={{ background: s.accent }} />
          {s.imageType === "cutout" && <Blueprint />}
          <div data-img className="absolute inset-0">
            <Image
              src={s.image}
              alt={s.imageAlt}
              fill
              draggable={false}
              sizes="(max-width: 780px) 100vw, 56vw"
              priority={i === 0}
              className={s.imageType === "cutout" ? "object-contain px-[6%] pb-[12%] pt-[9%] mix-blend-multiply" : "object-cover"}
            />
          </div>
          {s.imageType === "photo" && <div aria-hidden className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgb(7_27_50/0.35),rgb(7_27_50/0)_40%)]" />}
          <TechTag className="right-3 top-3 min-[781px]:right-[22px] min-[781px]:top-[22px]" accent={s.accent} {...s.tags[0]} />
          <TechTag className="bottom-[22px] left-[26px] max-[780px]:hidden" accent={s.accent} {...s.tags[1]} />
        </div>
      </div>

      <div className="grid grid-cols-2 bg-navy text-white min-[1101px]:grid-cols-4">
        {s.benefits.map((b, k) => (
          <div key={b.label} className={`label-head relative flex items-center gap-2.5 p-3.5 text-[11px] leading-tight tracking-[0.02em] min-[781px]:gap-3.5 min-[781px]:px-[22px] min-[781px]:py-[18px] min-[781px]:text-[12.5px] ${k > 0 ? "before:absolute before:inset-y-[28%] before:left-0 before:w-px before:bg-white/18" : ""} ${k === 2 ? "max-[1100px]:before:hidden" : ""}`}>
            <Icon name={b.icon} strokeWidth={1.3} className="size-[22px] flex-none brightness-125 min-[781px]:size-7" style={{ color: s.accent }} />
            <span>{b.label}</span>
          </div>
        ))}
      </div>
    </article>
  );
}

function TechTag({ label, value, accent, className }: { label: string; value: string; accent: string; className: string }) {
  return (
    <div className={`absolute z-[4] flex max-w-[min(300px,70%)] flex-col gap-0.5 border-l-[3px] bg-white/95 px-3.5 py-2 text-[12.5px] leading-snug shadow-[0_8px_24px_-14px_rgb(7_27_50/0.5)] ${className}`} style={{ borderColor: accent }}>
      <small className="label-head text-[10.5px] tracking-[0.08em]" style={{ color: accent }}>{label}</small>
      {value}
    </div>
  );
}

function Blueprint() {
  return (
    <svg viewBox="0 0 700 460" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth={1} className="pointer-events-none absolute inset-0 size-full text-blue opacity-35" aria-hidden>
      <rect x="70" y="40" width="250" height="70" />
      <path d="M70 40c-22 0-34 16-34 35s12 35 34 35M320 40c22 0 34 16 34 35s-12 35-34 35M110 40V20h26v20M270 110v20h26v-20M90 62h210M90 75h210M90 88h210" />
      <rect x="430" y="30" width="200" height="120" />
      <path d="M450 30v120M470 30v120M490 30v120M510 30v120M530 30v120M550 30v120M570 30v120M590 30v120M610 30v120" />
      <path d="M36 170h290M430 170h200" opacity=".6" />
      <path d="M600 300a60 60 0 1 0 .1 0" opacity=".45" strokeDasharray="3 5" />
    </svg>
  );
}
