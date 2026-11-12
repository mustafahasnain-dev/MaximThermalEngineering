// JSON-LD builders. Only real business facts from the old site are used.
// TODO (owner): geo coordinates, opening hours and a logo in SVG are not known yet; they are left out
// rather than guessed. Add them to `org` below when supplied.
import { site } from '../data/site';
import type { Faq } from '../data/seo';

const U = site.url;
export const ORG_ID = `${U}/#organization`;
const abs = (p: string) => (p.startsWith('http') ? p : U + p);

export const orgGraph = () => [
  {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': ORG_ID,
    name: site.name,
    url: U + '/',
    logo: `${U}/logo/Maxim-logo.png`,
    image: `${U}/logo/Maxim-logo.png`,
    description: site.tagline,
    telephone: site.phone,
    email: 'shoaib.radiators@gmail.com',
    priceRange: '$$',
    areaServed: { '@type': 'Country', name: 'Pakistan' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Plot #257, Sector 5, Korangi Industrial Area',
      addressLocality: 'Karachi',
      addressRegion: 'Sindh',
      addressCountry: 'PK',
    },
    // Other facilities, listed as departments of the same business.
    department: [
      { '@type': 'LocalBusiness', name: `${site.name} – Workshop Karachi`, telephone: site.phone, address: { '@type': 'PostalAddress', streetAddress: 'L-68, Sector 48 "C", near Coast Guard, Korangi', addressLocality: 'Karachi', addressRegion: 'Sindh', addressCountry: 'PK' } },
      { '@type': 'LocalBusiness', name: `${site.name} – Factory Faisalabad`, telephone: site.phone, address: { '@type': 'PostalAddress', streetAddress: '3 km 76 R.B Rasool Pur, Sheikhupura Road', addressLocality: 'Faisalabad', addressRegion: 'Punjab', addressCountry: 'PK' } },
      { '@type': 'LocalBusiness', name: `${site.name} – Workshop Lahore`, telephone: site.phone, address: { '@type': 'PostalAddress', streetAddress: 'Babu Sabu Band Road, Shera Kot', addressLocality: 'Lahore', addressRegion: 'Punjab', addressCountry: 'PK' } },
    ],
    contactPoint: [{ '@type': 'ContactPoint', telephone: site.phone, contactType: 'sales', areaServed: 'PK', availableLanguage: ['en', 'ur'] }],
    sameAs: Object.values(site.social),
  },
  { '@type': 'WebSite', '@id': `${U}/#website`, url: U + '/', name: site.name, publisher: { '@id': ORG_ID }, inLanguage: 'en' },
];

export type Crumb = { label: string; href?: string };
export const breadcrumb = (crumbs: Crumb[], path: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: abs(c.href ?? path) })),
});

export const faqPage = (faqs: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const service = (name: string, serviceType: string, description: string, path: string) => ({
  '@type': 'Service',
  name,
  serviceType,
  description,
  url: abs(path),
  provider: { '@id': ORG_ID },
  areaServed: { '@type': 'Country', name: 'Pakistan' },
});

export const article = (a: { title: string; description: string; path: string; image?: string; published: string; modified?: string }) => ({
  '@type': 'BlogPosting',
  headline: a.title,
  description: a.description,
  mainEntityOfPage: abs(a.path),
  url: abs(a.path),
  ...(a.image ? { image: abs(a.image) } : {}),
  datePublished: a.published,
  dateModified: a.modified ?? a.published,
  author: { '@type': 'Organization', name: site.name, url: U + '/' },
  publisher: { '@id': ORG_ID },
  inLanguage: 'en',
});
