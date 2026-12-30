import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/ui/JsonLd";
import { siteUrl } from "@/lib/seo";

interface Crumb {
  label: string;
  href: string;
}

interface Props {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  crumbs: Crumb[];
  image?: string;
  imageAlt?: string;
  accent?: string;
  children?: ReactNode;
}

/** Inner-page hero: breadcrumb, heading, lead and an optional photograph. */
export function PageHero({ eyebrow, title, lead, crumbs, image, imageAlt = "", accent = "var(--color-red)", children }: Props) {
  const all = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <section className="relative overflow-hidden bg-light lg:pt-[78px]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${siteUrl}${c.href}` })),
        }}
      />
      <div aria-hidden className="grid-texture pointer-events-none absolute inset-0 [mask-image:linear-gradient(90deg,#000,transparent_70%)]" />
      <div className={`container-x relative grid items-center gap-10 py-[clamp(40px,6vw,80px)] ${image ? "lg:grid-cols-[1fr_1fr]" : ""}`}>
        <div>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-muted">
              {all.map((c, i) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                  {i === all.length - 1 ? (
                    <span aria-current="page" className="text-navy">{c.label}</span>
                  ) : (
                    <Link href={c.href} className="hover:text-red">{c.label}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="display mb-5 text-[clamp(36px,5vw,64px)] text-navy">{title}</h1>
          <p className="max-w-[54ch] text-[clamp(15px,1.25vw,18px)] leading-relaxed text-[#25384d]">{lead}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3.5">{children}</div>}
        </div>
        {image && (
          <div className="relative aspect-[16/11] overflow-hidden bg-white shadow-[var(--shadow-panel)]">
            <span aria-hidden className="absolute inset-y-0 left-0 z-[2] w-1" style={{ background: accent }} />
            <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
