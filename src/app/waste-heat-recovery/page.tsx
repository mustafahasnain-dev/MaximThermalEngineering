import { WasteHeatDemo } from "@/components/sections/WasteHeatDemo";
import { ContactSection } from "@/components/sections/ContactSection";
import { Button } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Waste Heat Recovery Calculator",
  description:
    "Estimate recoverable heat from engine exhaust or flue gas with an interactive calculator, then talk to Maxim Thermal Engineering about a recovery system.",
  path: "/waste-heat-recovery",
  image: "/images/svc-waste-heat.webp",
});

export default function WasteHeatPage() {
  return (
    <>
      <WasteHeatDemo headingLevel="h1" />
      <section className="bg-white py-12">
        <div className="container-x flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-[60ch] text-muted">
            Want to know what recovery equipment would suit your exhaust source? See our waste heat recovery solutions or send us your operating data.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Button href="/solutions/waste-heat-recovery" variant="outline">Recovery Solutions</Button>
            <Button href="#quote" arrow>Request a Quote</Button>
          </div>
        </div>
      </section>
      <ContactSection defaultService="Waste Heat Recovery" showCta={false} />
    </>
  );
}
