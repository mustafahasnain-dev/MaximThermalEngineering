"use client";

import { useId, useMemo, useState } from "react";
import { ChevronDown, Flame, Thermometer, Wind, Zap } from "lucide-react";
import { calcWasteHeat, WHR } from "@/lib/wasteHeat";
import { CounterAnimation } from "@/components/animations/CounterAnimation";
import { Eyebrow, Hl } from "@/components/ui/SectionHeading";

const fmt = (n: number, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (v: number, [a, b]: readonly [number, number]) => `${((v - a) / (b - a)) * 100}%`;

export function WasteHeatDemo({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const [tIn, setTIn] = useState(380);
  const [mDot, setMDot] = useState(3);
  const r = useMemo(() => calcWasteHeat(tIn, mDot), [tIn, mDot]);
  const id = useId();
  const H = headingLevel;

  const heat = (tIn - WHR.tRange[0]) / (WHR.tRange[1] - WHR.tRange[0]);
  const gasDur = Math.max(0.35, 2.2 - mDot * 0.18);
  const waterDur = Math.max(0.45, 2.4 - (r.waterM3h / 3.6) * 0.25);

  return (
    <section id="heat-recovery" aria-labelledby={`${id}-t`} className={`section-y relative overflow-hidden bg-light ${headingLevel === "h1" ? "lg:!pt-[150px]" : ""}`}>
      <div aria-hidden className="grid-texture-sm pointer-events-none absolute inset-0" />
      <div className="container-x relative grid items-start gap-[clamp(28px,4vw,56px)] min-[1181px]:grid-cols-[34fr_66fr]">
        <div data-reveal>
          <Eyebrow>Interactive Demonstration</Eyebrow>
          <H id={`${id}-t`} className="display mb-4.5 text-[clamp(30px,4vw,52px)]">
            Waste Heat <Hl>Recovery</Hl>
          </H>
          <p className="mb-8 max-w-[52ch] leading-relaxed text-muted">
            Convert exhaust heat into usable energy and improve overall plant efficiency. Move the sliders to estimate the heat you could recover.
          </p>

          <RangeControl
            id={`${id}-t-in`}
            label="Exhaust Temperature"
            icon={<Flame className="size-6 text-red" strokeWidth={1.5} />}
            value={tIn}
            display={`${tIn} °C`}
            min={WHR.tRange[0]}
            max={WHR.tRange[1]}
            step={5}
            onChange={setTIn}
            color="var(--color-red)"
            fill={pct(tIn, WHR.tRange)}
            scale={[`${WHR.tRange[0]} °C`, `${WHR.tRange[1]} °C`]}
          />
          <RangeControl
            id={`${id}-m`}
            label="Gas Mass Flow"
            icon={<Wind className="size-6 text-blue" strokeWidth={1.5} />}
            value={mDot}
            display={`${mDot.toFixed(1)} kg/s`}
            min={WHR.mRange[0]}
            max={WHR.mRange[1]}
            step={0.1}
            onChange={setMDot}
            color="var(--color-blue)"
            fill={pct(mDot, WHR.mRange)}
            scale={[`${WHR.mRange[0]} kg/s`, `${WHR.mRange[1]} kg/s`]}
          />

          <details className="group mt-2 border-t border-line pt-4 text-[13.5px] text-muted">
            <summary className="label-head flex cursor-pointer list-none items-center gap-2 text-xs tracking-[0.05em] text-navy">
              Calculation model &amp; assumptions <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
            </summary>
            <ul className="mt-3 list-disc space-y-1 pl-4.5">
              <li>Recoverable heat <code className="border border-line bg-white px-1">Q = ṁ × cₚ × (T_in − T_out)</code></li>
              <li>Exhaust gas specific heat cₚ = {WHR.cpGas} kJ/kg·K, taken as constant.</li>
              <li>Exhaust cooled to T_out = {WHR.tOut} °C, a typical lower limit to stay above the acid dew point.</li>
              <li>Water heated {WHR.twIn} → {WHR.twOut} °C (cₚ = {WHR.cpWater} kJ/kg·K); counter-flow; heat losses ignored.</li>
              <li>Annual energy assumes {fmt(WHR.hours)} operating hours per year.</li>
            </ul>
          </details>
        </div>

        <div className="grid items-stretch gap-5 min-[761px]:grid-cols-[minmax(0,1fr)_250px]" data-reveal>
          <div className="border border-line bg-white p-2.5">
            <Diagram tIn={tIn} gasOut={r.gasOut} q={r.q} waterM3h={r.waterM3h} heat={heat} gasDur={gasDur} waterDur={waterDur} />
          </div>

          <div className="grid grid-cols-2 gap-2.5 min-[761px]:flex min-[761px]:flex-col min-[761px]:gap-3.5" aria-live="polite">
            <div className="col-span-2 self-start bg-navy px-4.5 py-2 -skew-x-[14deg]">
              <span className="display inline-block skew-x-[14deg] text-[13px] tracking-[0.06em] text-white">Results</span>
            </div>
            <Result icon={<Zap className="size-[30px]" strokeWidth={1.4} />} label="Recoverable heat" color="red">
              <CounterAnimation value={r.q} suffix=" kW" />
            </Result>
            <Result icon={<Thermometer className="size-[30px]" strokeWidth={1.4} />} label="Temperature drop" color="blue">
              <CounterAnimation value={r.dT} suffix=" K" />
            </Result>
            <dl className="col-span-2 grid gap-2 border border-line bg-white px-4 py-3.5 text-[13px] text-muted">
              <div className="flex justify-between gap-2"><dt>Hot water 30→90 °C</dt><dd className="font-bold text-navy tabular-nums">{fmt(r.waterM3h, 1)} m³/h</dd></div>
              <div className="flex justify-between gap-2"><dt>Energy per year*</dt><dd className="font-bold text-navy tabular-nums">{fmt(r.annualMWh)} MWh</dd></div>
            </dl>
            <p className="col-span-2 text-xs leading-normal text-[#6A7B8C]">
              Indicative estimate for discussion only — not a certified engineering performance figure or a result from a Maxim project. *{fmt(WHR.hours)} h/yr.
            </p>
          </div>
          {r.dT <= 0 && (
            <p className="text-[12.5px] text-muted min-[761px]:col-span-2">
              Exhaust is at or below the {WHR.tOut} °C minimum outlet temperature — no heat is recoverable under this model.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function RangeControl(p: {
  id: string;
  label: string;
  icon: React.ReactNode;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  color: string;
  fill: string;
  scale: [string, string];
}) {
  return (
    <div className="mb-6.5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <label htmlFor={p.id} className="label-head flex items-center gap-2.5 text-[12.5px]">
          {p.icon}
          {p.label}
        </label>
        <output htmlFor={p.id} className="display min-w-24 border border-line bg-white px-2.5 py-2 text-center text-[15px]">
          {p.display}
        </output>
      </div>
      <input
        id={p.id}
        type="range"
        className="range"
        min={p.min}
        max={p.max}
        step={p.step}
        value={p.value}
        onChange={(e) => p.onChange(Number(e.target.value))}
        style={{ "--c": p.color, "--p": p.fill } as React.CSSProperties}
      />
      <div className="mt-0.5 flex justify-between text-[11.5px] text-[#7A8A9B]">
        <span>{p.scale[0]}</span>
        <span>{p.scale[1]}</span>
      </div>
    </div>
  );
}

function Result({ icon, label, color, children }: { icon: React.ReactNode; label: string; color: "red" | "blue"; children: React.ReactNode }) {
  const c = color === "red" ? "text-red before:bg-red" : "text-blue before:bg-blue";
  return (
    <div className={`relative flex flex-col items-start gap-1.5 border border-line bg-white p-3.5 before:absolute before:inset-y-0 before:left-0 before:w-[3px] min-[761px]:flex-row min-[761px]:items-center min-[761px]:gap-3.5 min-[761px]:p-4 ${c}`}>
      {icon}
      <div>
        <small className="label-head block text-[11px] text-navy">{label}</small>
        <strong className="display block text-[26px] tabular-nums min-[761px]:text-[32px]">{children}</strong>
      </div>
    </div>
  );
}

function Diagram({ tIn, gasOut, q, waterM3h, heat, gasDur, waterDur }: { tIn: number; gasOut: number; q: number; waterM3h: number; heat: number; gasDur: number; waterDur: number }) {
  const gasStyle = { "--dur": `${gasDur}s` } as React.CSSProperties;
  const waterStyle = { "--dur": `${waterDur}s` } as React.CSSProperties;
  const T = "font-[family-name:var(--font-head)] font-extrabold italic uppercase";
  return (
    <svg viewBox="0 0 640 380" role="img" aria-labelledby="dg-title dg-desc" className="h-auto w-full">
      <title id="dg-title">Counter-flow shell and tube waste heat recovery exchanger</title>
      <desc id="dg-desc">
        Hot exhaust gas at {tIn} °C enters the tube side on the left and leaves at {gasOut} °C on the right. Cold water at 30 °C enters the shell on the right and leaves at 90 °C on the left.
      </desc>
      <defs>
        <linearGradient id="gTube" x1="0" x2="1">
          <stop offset="0" stopColor={`hsl(358 ${55 + heat * 30}% ${62 - heat * 15}%)`} />
          <stop offset="1" stopColor="#7F9BB8" />
        </linearGradient>
        <linearGradient id="gShell" x1="0" x2="1">
          <stop offset="0" stopColor="#FDE4E5" />
          <stop offset="1" stopColor="#DDEDFA" />
        </linearGradient>
        <pattern id="pGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#E6ECF2" />
        </pattern>
        {[["mRed", "#E31E24"], ["mBlue", "#0878C9"], ["mGrey", "#7F9BB8"]].map(([idm, c]) => (
          <marker key={idm} id={idm} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" fill={c} />
          </marker>
        ))}
      </defs>
      <rect width="640" height="380" fill="url(#pGrid)" />

      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={14}>
        <path d="M30 92 H165 V148" stroke="#E31E24" opacity={0.55 + heat * 0.45} />
        <path d="M475 148 V92 H610" stroke="#7F9BB8" />
        <path d="M610 300 H420 V242" stroke="#0878C9" />
        <path d="M220 242 V300 H30" stroke="#E31E24" opacity={0.85} />
      </g>
      <g fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round">
        <path className="flow" style={gasStyle} d="M30 92 H165 V148" />
        <path className="flow" style={gasStyle} d="M475 148 V92 H610" />
        <path className="flow" style={waterStyle} d="M610 300 H420 V242" />
        <path className="flow" style={waterStyle} d="M220 242 V300 H30" />
      </g>
      <g strokeWidth={2.5} fill="none">
        <path d="M70 70 H110" stroke="#E31E24" markerEnd="url(#mRed)" />
        <path d="M530 70 H570" stroke="#7F9BB8" markerEnd="url(#mGrey)" />
        <path d="M570 322 H530" stroke="#0878C9" markerEnd="url(#mBlue)" />
        <path d="M110 322 H70" stroke="#E31E24" markerEnd="url(#mRed)" />
      </g>

      <path d="M190 150 H150 a42 45 0 0 0 0 90 H190 Z" fill="#fff" stroke="#071B32" strokeWidth={2.5} />
      <path d="M450 150 H490 a42 45 0 0 1 0 90 H450 Z" fill="#fff" stroke="#071B32" strokeWidth={2.5} />
      <rect x="190" y="150" width="260" height="90" fill="url(#gShell)" stroke="#071B32" strokeWidth={2.5} />
      <rect x="184" y="144" width="8" height="102" fill="#071B32" />
      <rect x="448" y="144" width="8" height="102" fill="#071B32" />
      <path d="M255 150 V215M320 175 V240M385 150 V215" stroke="#071B32" strokeWidth={1.5} opacity={0.45} />
      <g stroke="url(#gTube)" strokeWidth={5} strokeLinecap="round">
        {[163, 180, 196, 212, 228].map((y) => <path key={y} d={`M160 ${y} H480`} />)}
      </g>
      <g stroke="#fff" strokeWidth={1.6} fill="none">
        {[163, 196, 228].map((y) => <path key={y} className="tube-flow" style={gasStyle} d={`M160 ${y} H480`} />)}
      </g>
      <path d="M225 240 l-12 26 h44 l-12 -26 M405 240 l-12 26 h44 l-12 -26" fill="#fff" stroke="#071B32" strokeWidth={2} />
      <rect x="262" y="252" width="116" height="26" fill="#071B32" />
      <text x="320" y="270" textAnchor="middle" fill="#fff" fontSize="12" className={T}>Q = {fmt(q)} kW</text>

      <Label x={24} y={22} w={190} color="#E31E24" top="Hot exhaust gas in" bottom={`(${tIn} °C)`} cls={T} />
      <Label x={440} y={22} w={176} color="#7F9BB8" text="#4E6C8C" top="Exhaust out" bottom={`(${gasOut} °C)`} cls={T} />
      <Label x={440} y={318} w={176} color="#0878C9" top="Cold water in" bottom="(30 °C)" cls={T} />
      <Label x={24} y={318} w={190} color="#E31E24" top="Hot water out" bottom="(90 °C)" cls={T} />
      <text x="320" y="128" textAnchor="middle" fontSize="11" fill="#6A7B8C">SHELL &amp; TUBE · COUNTER-FLOW</text>
      <text x="320" y="300" textAnchor="middle" fontSize="11" fill="#6A7B8C">Water flow ≈ {fmt(waterM3h, 1)} m³/h</text>
    </svg>
  );
}

function Label({ x, y, w, color, text, top, bottom, cls }: { x: number; y: number; w: number; color: string; text?: string; top: string; bottom: string; cls: string }) {
  const cx = x + w / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={40} fill="#fff" stroke={color} strokeWidth={1.5} />
      <text x={cx} y={y + 16} textAnchor="middle" fill={text ?? color} fontSize="11" className={cls}>{top}</text>
      <text x={cx} y={y + 32} textAnchor="middle" fill={text ?? color} fontSize="12" className={cls}>{bottom}</text>
    </g>
  );
}
