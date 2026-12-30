import Image from "next/image";
import Link from "next/link";
import { featuredProject, projects } from "@/content/projects";
import { SectionHeading, Hl } from "@/components/ui/SectionHeading";

export function ProjectsShowcase({ limit, headingLevel = "h2" }: { limit?: number; headingLevel?: "h1" | "h2" }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return (
    <section id="projects" aria-labelledby="projects-title" className={`section-y bg-white ${headingLevel === "h1" ? "lg:!pt-[150px]" : ""}`}>
      <div className="container-x">
        <SectionHeading
          as={headingLevel}
          id="projects-title"
          eyebrow="Track record"
          title={<>Selected <Hl>Projects</Hl></>}
          lead="A cross-section of radiators, exchangers and cooling systems designed, manufactured or overhauled by our team."
        />
        <div className="grid items-start gap-[clamp(28px,4vw,64px)] lg:grid-cols-[5fr_7fr]">
          <figure className="m-0 border border-line bg-light" data-reveal>
            <div className="grid-texture relative aspect-[2/1] bg-white">
              <Image src={featuredProject.image} alt={featuredProject.imageAlt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-contain p-6 mix-blend-multiply" />
            </div>
            <figcaption className="border-t-[3px] border-blue px-5.5 pb-6 pt-5">
              <small className="label-head mb-1.5 block text-[11px] tracking-[0.08em] text-blue">Featured · {featuredProject.category}</small>
              <Link href={`/solutions/${featuredProject.solution}`} className="display text-lg leading-tight hover:text-red">
                {featuredProject.title}
              </Link>
            </figcaption>
          </figure>
          <ol className="border-t-2 border-navy" data-reveal="stagger">
            {list.map((p, i) => (
              <li key={p.title} className="border-b border-line">
                <Link
                  href={`/solutions/${p.solution}`}
                  className="grid grid-cols-[36px_minmax(0,1fr)] items-center gap-4 px-1 py-4.5 transition-[background,padding] duration-200 hover:bg-light hover:pl-3 sm:grid-cols-[48px_minmax(0,1fr)_auto]"
                >
                  <span className="font-mono text-[13px] tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="label-head block text-[15.5px] leading-tight">{p.title}</span>
                    <span className="mt-0.5 block text-sm text-muted">{p.detail}</span>
                  </span>
                  <span className="col-start-2 justify-self-start whitespace-nowrap text-[13px] text-muted sm:col-start-auto">
                    {p.category}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
