// Knowledge-hub articles written in Markdown (src/data/guides/*.md), served at /blog/<slug>/.
import type { Faq } from './seo';

type Fm = { title: string; seoTitle: string; description: string; date: string; updated?: string; img: string; alt: string; services: string[]; related: string[]; faqs: Faq[] };
type Md = { frontmatter: Fm; Content: any; rawContent: () => string };

const files = import.meta.glob<Md>('./guides/*.md', { eager: true });

export type Guide = Fm & { slug: string; Content: any; words: number };
export const guides: Guide[] = Object.entries(files)
  .map(([p, m]) => ({
    ...m.frontmatter,
    slug: p.split('/').pop()!.replace(/\.md$/, ''),
    Content: m.Content,
    words: m.rawContent().split(/\s+/).filter(Boolean).length,
  }))
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

export const guide = (slug: string) => guides.find((g) => g.slug === slug);
