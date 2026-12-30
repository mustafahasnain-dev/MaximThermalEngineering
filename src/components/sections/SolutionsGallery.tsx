import { MessageCircle } from "lucide-react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading, Hl } from "@/components/ui/SectionHeading";
import { company } from "@/content/company";

const steps: { icon: IconName; title: string; text: string; get: string; color: string }[] = [
  { icon: "headset", title: "Tell us your problem", text: "Send your engine model, or what needs cooling or heating. A photo of the old unit helps.", get: "Advice on the right unit", color: "#E31E24" },
  { icon: "compass", title: "We design it", text: "We work out the heat load and size the unit to fit your site.", get: "A design made for your job", color: "#D9660F" },
  { icon: "weld", title: "We build it", text: "Made in our own workshops in Karachi, Lahore and Faisalabad.", get: "A unit built to that design", color: "#0E7F99" },
  { icon: "wrench", title: "We install and support", text: "Installation, commissioning and repair across Pakistan.", get: "A running system with after-sales service", color: "#0B4F9C" },
];

const ask = `https://wa.me/${company.phone.whatsapp}?text=${encodeURIComponent("Hello Maxim, I need help with a cooling / heating job.")}`;

/** "How we work": four plain steps on a hot-to-cold line. Phones read it downwards, wide screens across. */
export function SolutionsGallery() {
  return (
    <section aria-labelledby="process-title" className="section-y relative overflow-hidden bg-[#EAF0F5]">
      <style>{`@media (prefers-reduced-motion:no-preference){.mx-flow::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent,#fff,transparent);animation:mx-down 1.8s linear infinite}@media (min-width:1280px){.mx-flow::after{background:linear-gradient(90deg,transparent,#fff,transparent);animation-name:mx-right}}}@keyframes mx-down{from{transform:translateY(-100%)}to{transform:translateY(100%)}}@keyframes mx-right{from{transform:translateX(-100%)}to{transform:translateX(100%)}}`}</style>
      <div className="container-x">
        <SectionHeading
          id="process-title"
          eyebrow="How we work"
          title={<>4 easy steps to <Hl>your solution</Hl></>}
          lead="You tell us the problem. We design, build and install the answer."
        />
        <ol data-reveal="stagger" className="relative grid gap-4 xl:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-3 xl:flex-col">
              {/* line to the next step */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="mx-flow absolute overflow-hidden left-[25px] top-[52px] -bottom-4 w-[3px] xl:-right-4 xl:bottom-auto xl:left-[52px] xl:top-[25px] xl:h-[3px] xl:w-auto"
                  style={{ background: `linear-gradient(135deg, ${s.color}, ${steps[i + 1].color})` }}
                />
              )}
              <span className="relative grid size-[52px] flex-none place-items-center rounded-full text-white shadow-[0_6px_14px_rgb(6_24_44/0.22)]" style={{ background: s.color }}>
                <Icon name={s.icon} className="size-6" />
              </span>
              <div className="flex flex-1 flex-col bg-white p-4 shadow-[0_8px_22px_rgb(6_24_44/0.07)] xl:p-6">
                <p className="text-[12.5px] font-bold" style={{ color: s.color }}>Step {i + 1}</p>
                <h3 className="label-head mb-1.5 text-[17px] text-navy">{s.title}</h3>
                <p className="mb-3 text-[14px] leading-relaxed text-muted">{s.text}</p>
                <p className="mt-auto border-l-[3px] bg-[#F3F6FA] px-3 py-2 text-[13px] leading-snug text-navy" style={{ borderColor: s.color }}>
                  <strong>You get:</strong> {s.get}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <a href={ask} target="_blank" rel="noopener noreferrer" className="label-head mx-auto mt-7 flex min-h-12 max-w-[420px] items-center justify-center gap-2 bg-[#0F7A3D] px-4 text-[14px] text-white">
          <MessageCircle className="size-5" /> Start step 1 on WhatsApp
        </a>
      </div>
    </section>
  );
}
