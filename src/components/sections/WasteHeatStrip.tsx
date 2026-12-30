"use client";

import { useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Flame, Wind } from "lucide-react";
import { CounterAnimation } from "@/components/animations/CounterAnimation";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { calcWasteHeat, WHR } from "@/lib/wasteHeat";

const START = { tIn: 380, mDot: 3 };

/**
 * Compact waste heat calculator that fills the white gap under the product banner.
 * Same model as WasteHeatDemo (lib/wasteHeat), same background and edge shadows as SectionGap,
 * and the same 200px height from 1280px up. Narrower screens stack and grow with the content.
 */
export function WasteHeatStrip() {
  const root = useRef<HTMLElement>(null);
  const intro = useRef<gsap.core.Tween | null>(null);
  const [tIn, setTIn] = useState(START.tIn);
  const [mDot, setMDot] = useState(START.mDot);
  const [touched, setTouched] = useState(false);
  const r = calcWasteHeat(tIn, mDot);
  const id = useId();

  // On first view the exhaust heats up once, so visitors see what the slider does. Any input stops it.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const heatUp = { t: WHR.tRange[0] as number };
      intro.current = gsap.to(heatUp, {
        t: START.tIn,
        duration: 2.2,
        ease: "power2.inOut",
        onUpdate: () => setTIn(Math.round(heatUp.t / 5) * 5),
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      });
    },
    { scope: root },
  );

  const change = (set: (v: number) => void) => (v: number) => {
    intro.current?.kill();
    setTouched(true);
    set(v);
  };

  return (
    <section
      ref={root}
      aria-labelledby={`${id}-title`}
      className="flex items-center bg-white py-9 shadow-[inset_0_10px_14px_-6px_rgb(8_120_201/0.6),inset_0_-10px_14px_-6px_rgb(8_120_201/0.6)] md:py-12 md:shadow-[inset_0_22px_28px_-10px_rgb(8_120_201/0.6),inset_0_-22px_28px_-10px_rgb(8_120_201/0.6)] xl:h-[200px] xl:py-0"
    >
      <div className="container-x grid items-center gap-x-[clamp(22px,2.1vw,44px)] gap-y-6 md:grid-cols-2 xl:grid-cols-[auto_minmax(228px,1fr)_minmax(0,2.1fr)_auto]">
        <div>
          <h2 id={`${id}-title`} className="display text-[clamp(26px,2vw,38px)] text-navy">
            Waste heat <br className="max-md:hidden" />
            recovery
          </h2>
          <p className="mt-2.5 text-[14px] leading-snug text-balance text-[#25384d] xl:max-w-[21ch] xl:text-[13px] 2xl:text-[14px]">Move the sliders to see the heat you could recover.</p>
        </div>

        <div className="grid gap-3 xl:gap-2">
          <Slider id={`${id}-t`} label="Exhaust temperature" icon={<Flame aria-hidden className="size-[18px] text-red" strokeWidth={1.75} />} display={`${tIn} °C`} value={tIn} range={WHR.tRange} step={5} color="var(--color-red)" onChange={change(setTIn)} />
          <Slider id={`${id}-m`} label="Gas mass flow" icon={<Wind aria-hidden className="size-[18px] text-blue" strokeWidth={1.75} />} display={`${mDot.toFixed(1)} kg/s`} value={mDot} range={WHR.mRange} step={0.1} color="var(--color-blue)" onChange={change(setMDot)} />
        </div>

        <Exchanger tIn={tIn} gasOut={r.gasOut} mDot={mDot} waterM3h={r.waterM3h} />

        <div aria-live={touched ? "polite" : "off"} className="xl:w-[270px] 2xl:w-[330px]">
          <div className="flex items-center gap-4 border-l-[4px] border-red pl-4 2xl:gap-6">
            <p className="w-[122px] flex-none 2xl:w-[150px]">
              <span className="label-head block text-[12px] text-navy 2xl:text-[13px]">Recoverable heat</span>
              <span className="display mt-1 block text-[38px] tabular-nums text-red 2xl:text-[48px]">
                <CounterAnimation value={r.q} />
              </span>
              <span className="label-head block text-[13px] text-navy">kW</span>
            </p>
            <dl className="grid flex-1 gap-1.5 text-[12px] leading-tight text-[#25384d] 2xl:text-[13px]">
              <Row label="Temperature drop"><CounterAnimation value={r.dT} suffix=" K" /></Row>
              <Row label={`Hot water at ${WHR.twOut} °C`}><CounterAnimation value={r.waterM3h} decimals={1} suffix=" m³/h" /></Row>
              <Row label="Energy per year*"><CounterAnimation value={r.annualMWh} suffix=" MWh" /></Row>
            </dl>
          </div>
          <p className="mt-2 text-[11px] leading-snug text-muted">
            *Indicative estimate, {WHR.hours.toLocaleString("en-US")} h/yr.{" "}
            <a href="#heat-recovery" className="font-semibold text-navy underline underline-offset-2 hover:text-red">See full calculator</a>
          </p>
        </div>
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd className="font-bold tabular-nums text-navy">{children}</dd>
    </div>
  );
}

function Slider({ id, label, icon, display, value, range: [min, max], step, color, onChange }: {
  id: string; label: string; icon: ReactNode; display: string; value: number; range: readonly [number, number]; step: number; color: string; onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center gap-2">
        {icon}
        <label htmlFor={id} className="label-head text-[13px] text-navy">{label}</label>
        <output htmlFor={id} className="label-head ml-auto text-[14px] whitespace-nowrap tabular-nums text-navy"><strong className="font-bold">{display}</strong></output>
      </div>
      <input
        id={id}
        type="range"
        className="range block"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--p": `${((value - min) / (max - min)) * 100}%`, "--c": color } as CSSProperties}
      />
    </div>
  );
}

/** Shell and tube exchanger: gas runs left to right along the top, water right to left along the bottom. */
function Exchanger({ tIn, gasOut, mDot, waterM3h }: { tIn: number; gasOut: number; mDot: number; waterM3h: number }) {
  const heat = (tIn - WHR.tRange[0]) / (WHR.tRange[1] - WHR.tRange[0]);
  const gas = { "--dur": `${Math.max(0.35, 2.2 - mDot * 0.18)}s` } as CSSProperties;
  const water = { "--dur": `${Math.max(0.45, 2.4 - (waterM3h / 3.6) * 0.25)}s` } as CSSProperties;
  const pipes = { gasIn: "M8 20H212V40", gasOut: "M348 40V20H552", waterIn: "M552 120H348V100", waterOut: "M212 100V120H8" };
  return (
    <svg viewBox="0 0 560 140" role="img" aria-label={`Shell and tube heat exchanger: exhaust gas enters at ${tIn} °C and leaves at ${gasOut} °C, heating water from ${WHR.twIn} to ${WHR.twOut} °C`} className="h-auto w-full xl:max-h-[140px]">
      <defs>
        <linearGradient id="whs-shell"><stop offset="0" stopColor="#E31E24" stopOpacity={0.12 + heat * 0.5} /><stop offset="1" stopColor="#0878C9" stopOpacity="0.22" /></linearGradient>
      </defs>
      <g fill="none" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
        <path d={pipes.gasIn} stroke="#E31E24" opacity={0.5 + heat * 0.5} />
        <path d={pipes.gasOut} stroke="#7F9BB8" />
        <path d={pipes.waterIn} stroke="#0878C9" />
        <path d={pipes.waterOut} stroke="#E31E24" opacity="0.85" />
      </g>
      <g fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
        <path className="flow" style={gas} d={pipes.gasIn} />
        <path className="flow" style={gas} d={pipes.gasOut} />
        <path className="flow" style={water} d={pipes.waterIn} />
        <path className="flow" style={water} d={pipes.waterOut} />
      </g>
      <g stroke="#071B32" strokeWidth="2.5">
        <path d="M190 38H182a32 32 0 0 0 0 64H190ZM370 38H378a32 32 0 0 1 0 64H370Z" fill="#fff" />
        <rect x="190" y="38" width="180" height="64" fill="#fff" />
        <rect x="190" y="38" width="180" height="64" fill="url(#whs-shell)" />
        <path d="M188 32V108M372 32V108" strokeWidth="6" />
        <path d="M235 39V84M280 56V101M325 39V84" strokeWidth="1.5" opacity="0.45" />
      </g>
      <g fill="none" stroke="#fff" strokeWidth="2.5">
        {[52, 70, 88].map((y) => <path key={y} className="tube-flow" style={gas} d={`M194 ${y}H366`} />)}
      </g>
      <g fontSize="14" fontWeight="600" className="[font-family:var(--font-head)]">
        <PipeLabel x={8} y={45} color="#C1161C" name="Hot exhaust in" short="Gas" value={`${tIn} °C`} />
        <PipeLabel x={8} y={85} color="#C1161C" name="Hot water out" short="Water" value={`${WHR.twOut} °C`} />
        <PipeLabel x={552} y={45} color="#4E6C8C" name="Exhaust out" short="Gas" value={`${gasOut} °C`} end />
        <PipeLabel x={552} y={85} color="#0668AE" name="Cold water in" short="Water" value={`${WHR.twIn} °C`} end />
      </g>
    </svg>
  );
}

/** Two-line label on wide screens; one larger line ("Gas 380 °C") where the drawing is scaled down. */
function PipeLabel({ x, y, color, name, short, value, end = false }: { x: number; y: number; color: string; name: string; short: string; value: string; end?: boolean }) {
  const anchor = end ? "end" : "start";
  return (
    <>
      <text x={x} y={y} fill={color} textAnchor={anchor} className="max-lg:hidden">
        {name}
        <tspan x={x} dy="17" fontSize="16" fontWeight="800">{value}</tspan>
      </text>
      <text x={x} y={y + 13} fill={color} textAnchor={anchor} fontSize="20" fontWeight="700" className="lg:hidden">{short} {value}</text>
    </>
  );
}
