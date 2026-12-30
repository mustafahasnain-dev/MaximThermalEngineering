import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { getService, services } from "@/content/services";
import { projects } from "@/content/projects";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { company } from "@/content/company";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.shortName, description: s.metaDescription, path: `/solutions/${s.slug}`, image: s.image });
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const related = s.related.map(getService).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const refs = projects.filter((p) => p.solution === s.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.shortName,
          description: s.metaDescription,
          url: `${siteUrl}/solutions/${s.slug}`,
          areaServed: "PK",
          provider: { "@type": "Organization", name: company.name, url: siteUrl },
        }}
      />
      <PageHero
        eyebrow="Solutions"
        title={<>{s.title[0]} <span style={{ color: s.accent }}>{s.title[1]}</span></>}
        lead={s.summary}
        crumbs={[{ label: "Solutions", href: "/solutions" }, { label: s.shortName, href: `/solutions/${s.slug}` }]}
        image={s.imageType === "photo" ? s.image : undefined}
        imageAlt={s.imageAlt}
        accent={s.accent}
      >
        <Button href="#quote" arrow>Request a Quote</Button>
        {s.slug === "waste-heat-recovery" && <Button href="/waste-heat-recovery" variant="outline">Try the Calculator</Button>}
      </PageHero>

      {/* Introduction + product photography */}
      <section className="section-y bg-white">
        <div className="container-x grid items-center gap-[clamp(28px,5vw,72px)] lg:grid-cols-2">
          <div data-reveal>
            <Eyebrow>Overview</Eyebrow>
            <h2 className="display mb-6 text-[clamp(26px,3vw,40px)]">What we deliver</h2>
            {s.intro.map((p) => (
              <p key={p} className="mb-4 leading-relaxed text-muted">{p}</p>
            ))}
          </div>
          <div className={`relative aspect-[16/11] overflow-hidden border border-line ${s.imageType === "cutout" ? "grid-texture bg-white" : ""}`} data-reveal>
            <Image
              src={s.image}
              alt={s.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={s.imageType === "cutout" ? "object-contain p-8 mix-blend-multiply" : "object-cover"}
            />
          </div>
        </div>
      </section>

      {/* Features & capabilities */}
      <section className="section-y relative overflow-hidden bg-light" style={{ "--a": s.accent } as React.CSSProperties}>
        <div className="container-x grid gap-[clamp(28px,5vw,72px)] lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Eyebrow>Capabilities</Eyebrow>
            <h2 className="display mb-8 text-[clamp(26px,3vw,40px)]">Features &amp; capabilities</h2>
            <ul className="grid gap-4 sm:grid-cols-2" data-reveal="stagger">
              {s.features.map((f) => (
                <li key={f.label} className="flex items-center gap-3.5 border border-line bg-white p-4">
                  <span className="grid size-12 flex-none place-items-center rounded-full border-[1.5px] border-navy text-[var(--a)]">
                    <Icon name={f.icon} className="size-6" />
                  </span>
                  <span className="label-head text-[13.5px] leading-tight">{f.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <ul className="divide-y divide-line border-y-2 border-navy bg-white">
              {s.capabilities.map((c) => (
                <li key={c} className="flex items-start gap-3 px-5 py-3.5 text-[15px]">
                  <Check className="mt-0.5 size-5 flex-none text-[var(--a)]" strokeWidth={2.2} aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Applications + references */}
      <section className="relative overflow-hidden bg-navy py-[clamp(56px,6vw,88px)] text-white">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div data-reveal>
            <Eyebrow light>Applications</Eyebrow>
            <h2 className="display mb-6 text-[clamp(26px,3vw,40px)]">Where it’s used</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {s.applications.map((a) => (
                <li key={a} className="label-head border-l-[3px] bg-white/5 px-4 py-3 text-[13px]" style={{ borderColor: s.accent }}>
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <Eyebrow light>Benefits</Eyebrow>
            <ul className="grid grid-cols-2 gap-px bg-white/10">
              {s.benefits.map((b) => (
                <li key={b.label} className="label-head flex items-center gap-3 bg-navy p-4 text-[12.5px]">
                  <Icon name={b.icon} className="size-7 flex-none" style={{ color: s.accent }} strokeWidth={1.3} />
                  {b.label}
                </li>
              ))}
            </ul>
            {refs.length > 0 && (
              <div className="mt-8">
                <p className="label-head mb-3 text-xs tracking-[0.08em] text-[#9DB3CA]">Project references</p>
                <ul className="space-y-2 text-[15px] text-[#C9D5E2]">
                  {refs.map((r) => (
                    <li key={r.title}><b className="text-white">{r.title}</b> — {r.detail}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related solutions */}
      <section className="section-y bg-white" aria-labelledby="related-title">
        <div className="container-x">
          <Eyebrow>Explore more</Eyebrow>
          <h2 id="related-title" className="display mb-8 text-[clamp(26px,3vw,40px)]">Related solutions</h2>
          <ul className="grid gap-4 md:grid-cols-3" data-reveal="stagger">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/solutions/${r.slug}`} className="group flex h-full flex-col border border-line bg-white transition-shadow hover:shadow-[var(--shadow-panel)]">
                  <div className={`relative aspect-[16/10] overflow-hidden ${r.imageType === "cutout" ? "grid-texture" : ""}`}>
                    <Image src={r.image} alt={r.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className={`transition-transform duration-700 group-hover:scale-105 ${r.imageType === "cutout" ? "object-contain p-4 mix-blend-multiply" : "object-cover"}`} />
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-1" style={{ background: r.accent }} />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="label-head mb-2 text-base">{r.shortName}</h3>
                    <p className="mb-4 text-sm leading-relaxed text-muted">{r.summary}</p>
                    <span className="label-head mt-auto inline-flex items-center gap-2 text-xs text-navy group-hover:text-red">
                      Learn more <ArrowRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection defaultService={s.shortName} />
    </>
  );
}
