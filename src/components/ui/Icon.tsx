import type { SVGProps } from "react";

/**
 * Custom thin-line engineering icons (24×24, stroke-based).
 * Kept as static internal markup; Lucide is used for generic UI icons.
 */
const paths = {
  radiator: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M6.5 5v14M10 5v14M13.5 5v14M17 5v14M1.5 8.5H3M1.5 15.5H3M21 8.5h1.5M21 15.5h1.5"/>',
  hx: '<rect x="5" y="8" width="14" height="8" rx="1"/><path d="M3 9v6M21 9v6M3 12h2M19 12h2M8 8V5h2.5M16 16v3h-2.5M7.5 11h9M7.5 13h9"/>',
  plate: '<rect x="6" y="3" width="12" height="18" rx="1"/><path d="M9 7v10M12 7v10M15 7v10M4 5h2M4 19h2M18 5h2M18 19h2"/>',
  coil: '<path d="M2 6h15a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h15"/><path d="M8 4v4M12 4v4M12 16v4M16 16v4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  flame: '<path d="M12 2.5c1 3.6 5.5 5.6 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2.6 1.4-4 2.6-5.3.3 1.7 1 2.6 2 3.2C11 8 12 5.5 12 2.5z"/><path d="M12 20a2.2 2.2 0 0 1-2.2-2.2c0-1.4 1.2-2.2 2.2-3.6 1 1.4 2.2 2.2 2.2 3.6A2.2 2.2 0 0 1 12 20z"/>',
  leaf: '<path d="M4.5 19.5C4.5 11 10 5 20 4c-.6 10-6.4 15.5-15.5 15.5z"/><path d="M4.5 19.5C8 15 11.5 12 16 9.5"/>',
  bolt: '<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z"/>',
  excavator: '<path d="M2 17h12M3 20h10a1.5 1.5 0 0 0 0-3H3a1.5 1.5 0 0 0 0 3z"/><path d="M4 17v-5h6l1 5M10 12l4-6 6 3-1.5 4.5M18.5 13.5 21 17h-4z"/>',
  truck: '<path d="M2 16V7h11l2 4h6v5zM2 16h19"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  generator: '<rect x="3" y="6" width="18" height="12" rx="1"/><path d="M6 18v2M18 18v2M6.5 10h5M6.5 13h5"/><circle cx="16" cy="12" r="2.6"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.3 5.2L3 17.9V21h3.1l6.4-6.4a4 4 0 0 0 5.2-5.3l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  fan: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="1.6"/><path d="M12 10.4c-.4-3 .6-5.4 2.6-5.4 2 0 1.8 3.4-1.4 5.8M13.5 12.6c2.8 1.2 4.3 3.3 3.3 5-1 1.7-3.9.1-4.6-3.6M10.5 12.8c-2.4 1.8-5 2-6 .3-1-1.7 2-3.3 5.8-2.1"/>',
  duct: '<path d="M2 6h11a5 5 0 0 1 5 5v11M2 12h9a1 1 0 0 1 1 1v9"/><path d="M2 4.5v9M10.5 22h9"/>',
  snow: '<path d="M12 2v20M3.5 7l17 10M3.5 17l17-10M9 3.5l3 2 3-2M9 20.5l3-2 3 2"/>',
  tower: '<path d="M7 21c1.2-5.5 1.2-11.5 0-17h10c-1.2 5.5-1.2 11.5 0 17z"/><path d="M4.5 21h15M8 9h8"/>',
  boiler: '<rect x="5" y="6" width="14" height="15" rx="2"/><path d="M9 2.5V6M15 2.5V6M12 11c1.5 1.7 3 2.6 3 4.3a3 3 0 0 1-6 0c0-1.7 1.5-2.6 3-4.3z"/>',
  steam: '<path d="M6.5 21c-2-2 2-4 0-6s2-4 0-6 2-4 0-6M12 21c-2-2 2-4 0-6s2-4 0-6 2-4 0-6M17.5 21c-2-2 2-4 0-6s2-4 0-6 2-4 0-6"/>',
  economizer: '<rect x="3.5" y="3.5" width="17" height="17" rx="1"/><path d="M3.5 8.5h11a2.3 2.3 0 0 1 0 4.6h-5a2.3 2.3 0 0 0 0 4.6h11"/>',
  beam: '<path d="M4 4h16M4 20h16M12 4v16M8 4v2.5M16 4v2.5M8 17.5V20M16 17.5V20"/>',
  weld: '<path d="M3 21l7.5-7.5M10.5 13.5l3-3 2 2-3 3zM15.5 8.5 18 6M19 2.5v2M21.5 5h-2M21 9l-1.4-1.4M14.5 3l1.4 1.4M3 21h9"/>',
  pipe: '<path d="M2 8h9a5 5 0 0 1 5 5v9M2 14h7a1 1 0 0 1 1 1v7"/><path d="M2 6v10M8.5 22H17.5M16 6h6M19 3v6"/>',
  drop: '<path d="M12 2.5S18.5 9.5 18.5 14a6.5 6.5 0 0 1-13 0C5.5 9.5 12 2.5 12 2.5z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>',
  hydraulic: '<rect x="2.5" y="9" width="12" height="6" rx="1"/><path d="M14.5 12h7M21.5 9v6M6 9V5.5h3.5M6 15v3.5h3.5M10 11v2"/>',
  cube: '<path d="M12 2.5l8.5 4.8v9.4L12 21.5l-8.5-4.8V7.3z"/><path d="M3.5 7.3 12 12l8.5-4.7M12 12v9.5"/>',
  compass: '<circle cx="12" cy="4.5" r="2"/><path d="M11 6.3 5 21M13 6.3 19 21M7.5 15c3 1.3 6 1.3 9 0"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="M2 12.5l10 5 10-5M2 16.5l10 5 10-5"/>',
  headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/><path d="M19 20c0 1.3-1.3 2-3 2h-3"/>',
  factory: '<path d="M2 21V10l6 4v-4l6 4V4h5v17zM1 21h22"/><path d="M6 17.5h2M11 17.5h2M16 17.5h1.5"/>',
  building: '<path d="M4 21V4.5L12 3v18M12 8h8v13M2 21h20"/><path d="M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2"/>',
  derrick: '<path d="M7.5 21 12 3l4.5 18M9.6 13.5h4.8M10.7 8.5h2.6M4.5 21h15M8.5 17.5l7-4M15.5 17.5l-7-4"/>',
  thermo: '<path d="M10 13.6V5a2 2 0 0 1 4 0v8.6a4 4 0 1 1-4 0z"/><path d="M12 9v7.5M16.5 6h2.5M16.5 9h2"/>',
  gauge: '<path d="M3.5 18a9 9 0 1 1 17 0"/><path d="M12 14l4.2-5"/><circle cx="12" cy="14" r="1.3"/>',
  shield: '<path d="M12 2.5l8 3v6c0 5-3.5 8.6-8 10-4.5-1.4-8-5-8-10v-6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  chart: '<path d="M4 20v-5M9 20v-8M14 20v-6M19 20V9M2.5 20h19"/><path d="M4 10l5-4 4 3 6.5-6M16 3h3.5v3.5"/>',
  flask: '<path d="M9.5 3h5M10.5 3v6L5 18.6A1.6 1.6 0 0 0 6.4 21h11.2a1.6 1.6 0 0 0 1.4-2.4L13.5 9V3M7.8 14.5h8.4"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  bus: '<path d="M4 6 2 7"/><path d="M10 6h4"/><path d="m22 7-2-1"/><rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="M8 15h.01"/><path d="M16 15h.01"/><path d="M6 19v2"/><path d="M18 21v-2"/>',
  tractor: '<path d="m10 11 11 .9a1 1 0 0 1 .8 1.1l-.665 4.158a1 1 0 0 1-.988.842H20"/><path d="M16 18h-5"/><path d="M18 5a1 1 0 0 0-1 1v5.573"/><path d="M3 4h8.129a1 1 0 0 1 .99.863L13 11.246"/><path d="M4 11V4"/><path d="M7 15h.01"/><path d="M8 10.1V4"/><circle cx="18" cy="18" r="2"/><circle cx="7" cy="15" r="5"/>',
  pickaxe: '<path d="m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999"/><path d="M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024"/><path d="M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069"/><path d="M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z"/>',
  bricks: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 9v6"/><path d="M16 15v6"/><path d="M16 3v6"/><path d="M3 15h18"/><path d="M3 9h18"/><path d="M8 15v6"/><path d="M8 3v6"/>',
  microscope: '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
  shirt: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"/>',
  pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7"/><path d="m8.5 8.5 7 7"/>',
  paper: '<path d="M15 12h-5"/><path d="M15 8h-5"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"/>',
  fuel: '<path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"/><path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"/><path d="M2 21h13"/><path d="M3 9h11"/>',
  wind: '<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>',
  pin: '<path d="M12 21.5s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9.5" r="2.5"/>',
} as const;

export type IconName = keyof typeof paths;

type Props = SVGProps<SVGSVGElement> & { name: IconName; title?: string };

export function Icon({ name, title, className = "size-6", strokeWidth = 1.5, ...rest }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      {...rest}
      dangerouslySetInnerHTML={{ __html: (title ? `<title>${title}</title>` : "") + paths[name] }}
    />
  );
}
