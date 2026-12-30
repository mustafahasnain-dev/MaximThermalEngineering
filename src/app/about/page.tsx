import { PageHero } from "@/components/layout/PageHero";
import { AdvantageSection } from "@/components/sections/AdvantageSection";
import { SolutionsGallery } from "@/components/sections/SolutionsGallery";
import { ContactSection } from "@/components/sections/ContactSection";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { company } from "@/content/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description: `${company.name} designs, manufactures and services industrial radiators, coils and heat exchangers from workshops in Karachi, Lahore and Faisalabad.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Maxim"
        title={<>Radiators, coils &amp; <span className="text-red">heat exchanger</span> solutions</>}
        lead="Maxim Thermal Engineering specialises in industrial radiators, heat exchangers, HVAC coils and cooling systems — designed, built and serviced by one engineering team."
        crumbs={[{ label: "About", href: "/about" }]}
        image="/images/svc-custom-thermal.webp"
        imageAlt="Custom radiators, fan coolers and heat exchangers in a Maxim facility"
      >
        <Button href="/solutions" arrow>Our Solutions</Button>
        <Button href="/projects" variant="outline">Projects</Button>
      </PageHero>

      <section className="section-y bg-white" aria-labelledby="footprint-title">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div data-reveal>
            <Eyebrow>Our footprint</Eyebrow>
            <h2 id="footprint-title" className="display mb-5 text-[clamp(26px,3vw,40px)]">Workshops across Pakistan</h2>
            <p className="leading-relaxed text-muted">
              With a head office in Korangi Industrial Area, Karachi, and workshops and a factory serving Lahore and Faisalabad, we build and repair equipment close to the plants that rely on it — and carry out installation and commissioning nationwide.
            </p>
          </div>
          <ul className="grid gap-px bg-line sm:grid-cols-2" data-reveal="stagger">
            {company.locations.map((l) => (
              <li key={l.label} className="bg-light p-6">
                <p className="label-head mb-2 text-sm text-blue">{l.label}</p>
                <address className="not-italic text-[15px] leading-relaxed">{l.address}</address>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SolutionsGallery />
      <AdvantageSection />
      <ContactSection />
    </>
  );
}
