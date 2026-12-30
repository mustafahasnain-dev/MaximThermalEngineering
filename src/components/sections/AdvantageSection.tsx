import { Phone } from "lucide-react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { company } from "@/content/company";

const items: { icon: IconName; title: string; text: string; tag: string; color: string }[] = [
  { icon: "compass", title: "Made for your job", tag: "Thermal design", text: "Application-specific thermal design and engineering.", color: "#FF4D52" },
  { icon: "weld", title: "Built under one roof", tag: "In-house fabrication", text: "Complete manufacturing in our own workshops for quality and control.", color: "#FF9A3D" },
  { icon: "layers", title: "Handed over working", tag: "Turnkey projects", text: "From design to installation and commissioning.", color: "#3FD0EC" },
  { icon: "headset", title: "We stay with you", tag: "Service and repair", text: "After-sales support, maintenance and performance optimisation.", color: "#6EA8FF" },
];

const pieces = ["Designer", "Fabricator", "Installer", "Repair shop"];

/** "Why Maxim": four separate suppliers collapse into one team, then what that gives the customer. */
export function AdvantageSection() {
  return (
    <section id="why-maxim" aria-labelledby="adv-title" className="section-y relative overflow-hidden bg-[#06182C] text-white">
      <style>{`@media (prefers-reduced-motion:no-preference){.adv-fan{animation:adv-spin 40s linear infinite}}@keyframes adv-spin{to{transform:rotate(360deg)}}`}</style>
      {/* slow blueprint fan */}
      <svg aria-hidden viewBox="-100 -100 200 200" className="adv-fan pointer-events-none absolute -right-[180px] -top-[140px] size-[520px] fill-[#12A9C9]/[0.07] stroke-[#3FD0EC]/20">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d="M0 0C12-40 36-64 56-52C48-24 28-8 0 0Z" transform={`rotate(${i * 40})`} />
        ))}
        <circle r="78" fill="none" />
        <circle r="92" fill="none" />
      </svg>

      <div className="container-x relative">
        <div data-reveal className="text-center">
          <p className="mb-2 text-[14px] font-bold text-[#3FD0EC]">Why Maxim</p>
          <h2 id="adv-title" className="display text-[clamp(38px,5.4vw,80px)] leading-[0.98]">
            One call.
            <br />
            <span className="bg-[linear-gradient(90deg,#FF4D52,#FF9A3D,#3FD0EC)] bg-clip-text pr-2 text-transparent">The whole job.</span>
          </h2>
        </div>

        {/* many suppliers → one team */}
        <div data-reveal className="mx-auto mt-7 max-w-[760px]">
          <p className="mb-2 text-center text-[13px] text-white/60">No need to manage four suppliers</p>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {pieces.map((p) => (
              <li key={p} className="border border-dashed border-white/30 py-2 text-center text-[13.5px] text-white/55 line-through decoration-[#FF4D52] decoration-2">
                {p}
              </li>
            ))}
          </ul>
          <span aria-hidden className="mx-auto block h-7 w-[3px] bg-[linear-gradient(#FF4D52,#3FD0EC)]" />
          <p className="display bg-white py-3 text-center text-[20px] text-navy shadow-[0_0_40px_rgb(63_208_236/0.35)]">
            One team: <span className="text-red">Maxim</span>
          </p>
        </div>

        <ul data-reveal="stagger" className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {items.map((it) => (
            <li key={it.title} className="group relative overflow-hidden border border-white/10 bg-white/[0.05] p-5 transition-transform duration-300 hover:-translate-y-1.5 hover:bg-white/[0.09] xl:p-7">
              <span aria-hidden className="absolute inset-x-0 top-0 h-[3px]" style={{ background: it.color }} />
              <span style={{ color: it.color }}>
                <Icon name={it.icon} strokeWidth={1.3} className="mb-4 size-11 transition-transform duration-300 group-hover:scale-110" />
              </span>
              <h3 className="label-head mb-1 text-[19px]">{it.title}</h3>
              <p className="mb-2 text-[12.5px] font-bold" style={{ color: it.color }}>{it.tag}</p>
              <p className="text-[14px] leading-relaxed text-white/70">{it.text}</p>
            </li>
          ))}
        </ul>

        <a href={company.phone.href} className="label-head mx-auto mt-8 flex min-h-12 max-w-[420px] items-center justify-center gap-2 bg-red px-4 text-[15px] text-white">
          <Phone className="size-5" /> Make that one call
        </a>
      </div>
    </section>
  );
}
