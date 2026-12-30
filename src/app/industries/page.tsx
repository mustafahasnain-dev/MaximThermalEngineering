import { PageHero } from "@/components/layout/PageHero";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries We Serve",
  description:
    "Thermal engineering for power generation, oil & gas, construction & mining, manufacturing, commercial buildings and process & steam plants across Pakistan.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Sectors"
        title={<>Industries <span className="text-red">We Serve</span></>}
        lead="Radiators, heat exchangers, coolers and HVAC systems for plants that cannot afford to overheat — across Pakistan and beyond."
        crumbs={[{ label: "Industries", href: "/industries" }]}
      />
      <IndustriesSection detailed />
      <ContactSection />
    </>
  );
}
