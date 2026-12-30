import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/services";
import { PageHero } from "@/components/layout/PageHero";
import { ServiceSlider } from "@/components/sliders/ServiceSlider";
import { ContactSection } from "@/components/sections/ContactSection";
import { Eyebrow, Hl } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Engineering Solutions",
  description:
    "Industrial, remote, automotive and heavy machinery radiators, heat exchangers, waste heat recovery, HVAC, boiler engineering, fabrication, air & oil coolers and custom thermal solutions.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="What we engineer"
        title={<>Engineering <span className="text-red">Solutions</span></>}
        lead="Thermal equipment designed, manufactured, installed and serviced by one team — from radiators and heat exchangers to HVAC and heat recovery."
        crumbs={[{ label: "Solutions", href: "/solutions" }]}
      />
      <section className="section-y bg-[linear-gradient(180deg,#EAF0F5_0%,var(--color-light)_100%)]" aria-labelledby="sol-slider-title">
        <div className="container-x">
          <ServiceSlider
            services={services}
            heading={
              <div>
                <Eyebrow>Browse</Eyebrow>
                <h2 id="sol-slider-title" className="display text-[clamp(28px,3vw,44px)]">
                  Solution <Hl>Overview</Hl>
                </h2>
              </div>
            }
          />
        </div>
      </section>

      <section className="section-y bg-white" aria-labelledby="sol-index-title">
        <div className="container-x">
          <Eyebrow>Index</Eyebrow>
          <h2 id="sol-index-title" className="display mb-8 text-[clamp(26px,3vw,40px)]">All solutions</h2>
          <ol className="border-t-2 border-navy" data-reveal="stagger">
            {services.map((s, i) => (
              <li key={s.slug} className="border-b border-line">
                <Link href={`/solutions/${s.slug}`} className="group grid grid-cols-[40px_48px_minmax(0,1fr)_auto] items-center gap-4 py-4.5 transition-[padding,background] hover:bg-light hover:pl-3">
                  <span className="display text-[15px]" style={{ color: s.accent }}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="grid size-12 place-items-center rounded-full border-[1.5px] border-navy">
                    <Icon name={s.features[0].icon} className="size-6" />
                  </span>
                  <span>
                    <span className="label-head block text-base">{s.shortName}</span>
                    <span className="mt-0.5 block text-sm text-muted max-sm:hidden">{s.summary}</span>
                  </span>
                  <ArrowRight className="size-5 text-navy transition-transform group-hover:translate-x-1 group-hover:text-red" aria-hidden />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
