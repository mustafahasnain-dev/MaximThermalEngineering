import type { Metadata } from "next";
import { company } from "@/content/company";

export const siteUrl = company.url.replace(/\/$/, "");

/** Builds consistent per-page metadata with canonical URL and Open Graph tags. */
export function pageMetadata({
  title,
  description,
  path,
  image = "/images/og-hero.jpg",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      url: path,
      siteName: company.name,
      type: "website",
      locale: "en_PK",
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${company.name}`, description, images: [image] },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: siteUrl,
  logo: `${siteUrl}/images/logo-dark.webp`,
  description: company.description,
  telephone: company.phone.display.replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressCountry: company.address.country,
  },
  areaServed: "PK",
  location: company.locations.map((l) => ({
    "@type": "Place",
    name: `${company.name}, ${l.label}`,
    address: { "@type": "PostalAddress", streetAddress: l.address, addressCountry: "PK" },
  })),
};
