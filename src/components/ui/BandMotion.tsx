import { useId, type CSSProperties } from "react";

/* Shared moving artwork for the white bands: a slow blueprint fan and the air it pushes across. */

/** Radiator fan drawn like the blueprints in the banners; only the blades turn. */
export function BlueprintFan({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 400" fill="none" stroke="var(--color-blue)" strokeWidth="1.5" className={className}>
      <circle cx="200" cy="200" r="196" strokeWidth="2.5" />
      <circle cx="200" cy="200" r="184" strokeDasharray="3 7" />
      <g className="origin-center animate-spin [animation-duration:16s]">
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} transform={`rotate(${(i * 360) / 7} 200 200)`} d="M196 158C176 118 178 62 206 26C240 28 268 42 284 62C258 82 232 116 218 164" fill="var(--color-blue)" fillOpacity="0.1" />
        ))}
      </g>
      <circle cx="200" cy="200" r="44" />
    </svg>
  );
}

/** Air leaving the fan: hot red cooling to blue, routed above and below the text. */
export function Airflow() {
  const id = useId();
  const lines = ["M190 34C300 22 420 18 1600 18", "M200 46C310 33 430 29 1600 29", "M200 162C310 169 430 171 1600 171", "M190 172C300 179 420 182 1600 182"];
  return (
    <svg aria-hidden viewBox="0 0 1600 200" preserveAspectRatio="none" fill="none" className="pointer-events-none absolute inset-0 hidden size-full lg:block">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="190" y1="0" x2="1600" y2="0">
          <stop offset="0" stopColor="#e31e24" stopOpacity="0" />
          <stop offset="0.12" stopColor="#e31e24" />
          <stop offset="0.6" stopColor="#0878c9" />
          <stop offset="1" stopColor="#0878c9" stopOpacity="0" />
        </linearGradient>
      </defs>
      {lines.map((d, i) => (
        <path key={d} d={d} stroke={`url(#${id})`} strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="flow" style={{ "--dur": `${1.1 + (i % 2) * 0.5}s` } as CSSProperties} />
      ))}
    </svg>
  );
}
