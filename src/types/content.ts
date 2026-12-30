import type { IconName } from "@/components/ui/Icon";

export interface Feature {
  icon: IconName;
  label: string;
}

export interface Service {
  slug: string;
  /** Two-part title: first line navy, second line accent colour. */
  title: [string, string];
  shortName: string;
  accent: string;
  image: string;
  imageAlt: string;
  /** "cutout" = product on white background, "photo" = full-bleed photograph. */
  imageType: "photo" | "cutout";
  /** Optional full-bleed banner artwork for the scroll showcase (no baked-in text; left side kept clear for copy). */
  scene?: string;
  summary: string;
  intro: string[];
  features: Feature[];
  capabilities: string[];
  applications: string[];
  benefits: Feature[];
  tags: [{ label: string; value: string }, { label: string; value: string }];
  related: string[];
  metaDescription: string;
}

/** A homepage slider slide. Every Service is one; slides without a service page set their own links. */
export type SlideData = Pick<
  Service,
  "slug" | "title" | "shortName" | "accent" | "image" | "imageAlt" | "imageType" | "scene" | "summary" | "features" | "benefits"
> & {
  /** Where the button goes, for slides with no service detail page. */
  href?: string;
  /** End of the summary, picked out in red. */
  summaryAccent?: string;
  /** Set when the scene artwork already has soft transparent edges, so the showcase adds no mask. */
  sceneHasAlpha?: boolean;
  /** Heading of the bar along the bottom of the slide (lists `benefits`). No heading, no bar. */
  benefitsTitle?: string;
};

export interface Industry {
  slug: string;
  name: string;
  icon: IconName;
  image: string;
  imageAlt: string;
  description: string;
  solutions: string[];
}

export interface Project {
  title: string;
  detail: string;
  category: string;
  solution: string;
}

export interface NavItem {
  label: string;
  href: string;
}
