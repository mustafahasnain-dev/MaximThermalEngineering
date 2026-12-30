import { MapPin, MessageCircle, Phone } from "lucide-react";
import { company } from "@/content/company";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Hl } from "@/components/ui/SectionHeading";

/** CTA band + contact details + quote form. */
export function ContactSection({ defaultService, showCta = true }: { defaultService?: string; showCta?: boolean }) {
  return (
    <section id="contact" aria-labelledby="cta-title" className="relative overflow-hidden bg-[#E8EEF4]">
      {showCta && (
        <div className="relative py-[clamp(48px,6vw,80px)]">
          <div className="container-x relative flex flex-wrap items-center gap-[clamp(20px,4vw,56px)]" data-reveal>
            <h2 id="cta-title" className="display text-[clamp(28px,3.4vw,46px)] min-[861px]:border-r-2 min-[861px]:border-red min-[861px]:pr-[clamp(20px,3vw,48px)]">
              Tell us what
              <br />
              <Hl>you need</Hl>
            </h2>
            <p className="max-w-[40ch] text-[#2D4258]">
              Three easy steps. Choose what you need, tell us about the job, and pick how we should reply.
            </p>
          </div>
        </div>
      )}
      <div className={`container-x ${showCta ? "" : "pt-[clamp(48px,6vw,80px)]"}`}>
        <div id="quote" className="relative mb-[clamp(64px,8vw,112px)] grid bg-white shadow-[var(--shadow-panel)] lg:grid-cols-[4fr_8fr]" data-reveal>
          {!showCta && <h2 id="cta-title" className="sr-only">Request a quote</h2>}
          <div className="bg-navy p-[clamp(24px,3vw,44px)] text-white">
            <h3 className="display mb-4 text-[22px]">Talk to an engineer</h3>
            <div className="mb-5 grid gap-2.5">
              <a href={`https://wa.me/${company.phone.whatsapp}`} target="_blank" rel="noopener noreferrer" className="label-head flex min-h-12 items-center justify-center gap-2 border-2 border-[#16A34A] bg-white text-[13.5px] text-navy">
                <MessageCircle className="size-5 text-[#16A34A]" aria-hidden /> WhatsApp us
              </a>
              <a href={company.phone.href} className="label-head flex min-h-12 items-center justify-center gap-2 bg-red text-[13.5px] text-white">
                <Phone className="size-4" aria-hidden /> Call now
              </a>
            </div>
            <ul>
              <li className="flex gap-3.5 border-t border-white/12 py-3.5 text-[14.5px] text-[#C9D5E2]">
                <Phone className="mt-0.5 size-5 flex-none text-red" strokeWidth={1.6} aria-hidden />
                <div>
                  <b className="label-head mb-0.5 block text-xs text-white">Telephone / WhatsApp</b>
                  <a href={company.phone.href} className="hover:text-white hover:underline">{company.phone.display}</a>
                </div>
              </li>
              {company.locations.map((l) => (
                <li key={l.label} className="flex gap-3.5 border-t border-white/12 py-3.5 text-[14.5px] text-[#C9D5E2]">
                  <MapPin className="mt-0.5 size-5 flex-none text-red" strokeWidth={1.6} aria-hidden />
                  <div>
                    <b className="label-head mb-0.5 block text-xs text-white">{l.label}</b>
                    <address className="not-italic">{l.address}</address>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <QuoteForm defaultService={defaultService} />
        </div>
      </div>
    </section>
  );
}

