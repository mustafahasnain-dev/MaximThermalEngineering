import { PageHero } from "@/components/layout/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { Button } from "@/components/ui/Button";
import { company } from "@/content/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact & Request a Quote",
  description: `Contact ${company.name} in Karachi, Lahore and Faisalabad. Call ${company.phone.display} or send your thermal requirement for a quote.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Tell us what <span className="text-red">you need</span></>}
        lead="Three easy steps. Choose what you need, tell us about the job, and pick how we should reply."
        crumbs={[{ label: "Contact", href: "/contact" }]}
      >
        <Button href={company.phone.href} arrow>Call {company.phone.display}</Button>
      </PageHero>
      <ContactSection showCta={false} />
    </>
  );
}
