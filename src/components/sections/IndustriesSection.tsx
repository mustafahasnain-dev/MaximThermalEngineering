import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/content/industries";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading, Hl } from "@/components/ui/SectionHeading";

/** Six photo cards with circular outline icons. Scrolls horizontally on phones. */
export function IndustriesSection({ headingLevel = "h2", detailed = false }: { headingLevel?: "h1" | "h2"; detailed?: boolean }) {
  return (
    <section id="industries" aria-labelledby="industries-title" className="section-y bg-white">
      <div className="container-x">
        <SectionHeading
          as={headingLevel}
          id="industries-title"
          eyebrow="Sectors"
          title={<>Industries <Hl>We Serve</Hl></>}
          lead="Radiators, exchangers and HVAC equipment for power plants, refineries, mines, factories and buildings."
        />
        <ul
          data-reveal="stagger"
          className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--gutter)] pb-1.5 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-3.5 sm:overflow-visible sm:px-0 xl:grid-cols-6"
        >
          {industries.map((ind) => (
            <li key={ind.slug} className="w-[68%] flex-none snap-start sm:w-auto">
              <Link
                href={`/solutions/${ind.solutions[0]}`}
                className="group flex h-full flex-col border border-line bg-white transition-shadow duration-300 hover:shadow-[var(--shadow-panel)]"
              >
                <div className="relative aspect-[4/3.2] overflow-hidden">
                  <Image
                    src={ind.image}
                    alt={ind.imageAlt}
                    fill
                    sizes="(max-width: 640px) 68vw, (max-width: 1280px) 33vw, 220px"
                    className="object-cover brightness-[.94] transition-[transform,filter] duration-700 ease-[var(--ease-brand)] group-hover:scale-[1.07] group-hover:brightness-105"
                  />
                </div>
                <div className="relative flex flex-1 flex-col gap-3 p-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 flex-none place-items-center rounded-full border-[1.5px] border-navy text-navy transition-colors duration-300 group-hover:border-red group-hover:text-red">
                      <Icon name={ind.icon} className="size-[22px] transition-transform duration-300 group-hover:-translate-y-0.5" />
                    </span>
                    <h3 className="label-head text-[13px] leading-tight">{ind.name}</h3>
                  </div>
                  {detailed && <p className="text-sm leading-relaxed text-muted">{ind.description}</p>}
                  <span aria-hidden className="mt-auto block h-0.5 w-8 origin-left scale-x-0 bg-blue transition-transform duration-300 group-hover:scale-x-100" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {!detailed && (
          <Link href="/industries" className="label-head mt-6 inline-flex items-center gap-2 text-[13px] text-navy hover:text-red">
            Explore industries <ArrowRight className="size-4" strokeWidth={2.2} />
          </Link>
        )}
      </div>
    </section>
  );
}
