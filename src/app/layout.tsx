import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RevealAnimation } from "@/components/animations/RevealAnimation";
import { CursorTrail } from "@/components/animations/CursorTrail";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { JsonLd } from "@/components/ui/JsonLd";
import { company } from "@/content/company";
import { organizationJsonLd, siteUrl } from "@/lib/seo";

// Google Tag Manager container
const gtmId = "GTM-K852BVZ4";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Industrial Radiators & Heat Exchangers in Pakistan | Maxim",
    template: `%s | ${company.name}`,
  },
  description:
    "Industrial radiators, heat exchangers and HVAC coils designed, built and repaired by Maxim Thermal Engineering in Karachi, Lahore and Faisalabad, Pakistan.",
  applicationName: company.name,
  openGraph: { siteName: company.name, locale: "en_PK", type: "website", images: [{ url: "/images/og-hero.jpg" }] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#071B32" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${openSans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
        <a href="#main" className="absolute -top-16 left-3 z-[100] bg-navy px-4 py-2.5 font-bold text-white focus:top-3">
          Skip to content
        </a>
        <JsonLd data={organizationJsonLd} />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <RevealAnimation />
        <FloatingContact />
        <CursorTrail />
      </body>
    </html>
  );
}
