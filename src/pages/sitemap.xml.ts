import type { APIRoute } from 'astro';
import { pages } from '../lib/pages';
import { posts } from '../data/posts';
import { projects } from '../data/projects';
import { portfolio } from '../data/portfolio';
import { guides } from '../data/guides';

const SITE = 'https://www.maximthermalengg.com';
// Pages without their own date use the build date.
const today = new Date().toISOString().slice(0, 10);
const iso = (d: string) => new Date(d).toISOString().slice(0, 10);

export const GET: APIRoute = () => {
  const urls: [string, string][] = [
    ['/', today],
    ...[...pages.keys()].filter((n) => n !== 'home' && n !== 'project' && !n.startsWith('project_')).map((n): [string, string] => [`/${n}/`, today]),
    ['/blog/', guides[0]?.date ?? today],
    ...guides.map((g): [string, string] => [`/blog/${g.slug}/`, g.updated ?? g.date]),
    ['/category/heat-exchanger/', today],
    ...posts.map((p): [string, string] => [`/heat-exchanger/${p.slug}/`, iso(p.date)]),
    ['/project/', today],
    ['/project-category/project/', today],
    ...projects.map((p): [string, string] => [`/project/${p.slug}/`, today]),
    ...portfolio.map((p): [string, string] => [`/project/${p.slug}/`, today]),
    ['/inquiry/', today],
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([p, d]) => `  <url><loc>${SITE}${p}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
