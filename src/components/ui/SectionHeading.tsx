import type { ReactNode } from "react";

interface Props {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  as?: "h1" | "h2";
  light?: boolean;
  aside?: ReactNode;
  id?: string;
}

/** Eyebrow + large italic heading + optional lead, used at the top of every section. */
export function SectionHeading({ eyebrow, title, lead, as: Tag = "h2", light = false, aside, id }: Props) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-6 md:mb-11" data-reveal>
      <div>
        <Eyebrow light={light}>{eyebrow}</Eyebrow>
        <Tag id={id} className={`display text-[clamp(30px,4vw,52px)] ${light ? "text-white" : "text-navy"}`}>
          {title}
        </Tag>
      </div>
      {lead && (
        <p className={`max-w-[44ch] border-l-2 pl-5 text-[15px] leading-relaxed md:text-base ${light ? "border-white/20 text-[#B8C6D6]" : "border-line text-muted"}`}>
          {lead}
        </p>
      )}
      {aside}
    </div>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`label-head mb-4 flex items-center gap-3 text-sm ${light ? "text-[#9DB3CA]" : "text-navy"}`}>
      <span className="accent-bar" aria-hidden />
      {children}
    </p>
  );
}

/** Red highlight span for headings. */
/** Kept for call sites; section titles now read in one colour so red stays for actions and the hero. */
export const Hl = ({ children }: { children: ReactNode }) => <>{children}</>;
