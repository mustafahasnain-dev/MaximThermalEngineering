import type { Metadata } from "next";
import { HeroSection } from "@/components/hero/HeroSection";
import { ProductRangeBanner } from "@/components/sections/ProductRangeBanner";
import { StrengthsStrip } from "@/components/sections/StrengthsStrip";
import { MobileBar } from "@/components/sections/MobileExtras";
import { ServiceShowcase } from "@/components/sections/ServiceShowcase";
import { SolutionsGallery } from "@/components/sections/SolutionsGallery";
import { WasteHeatDemo } from "@/components/sections/WasteHeatDemo";
import { AdvantageSection } from "@/components/sections/AdvantageSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Eyebrow, Hl } from "@/components/ui/SectionHeading";
import {
  conveyorSlide,
  coolersSlide,
  ductingSlide,
  heatExchangersSlide,
  hvacCoilsSlide,
  industrialRadiatorsSlide,
  remoteRadiatorsSlide,
  vehicleRadiatorsSlide,
} from "@/content/slides";

const homeSlides = [
  industrialRadiatorsSlide,
  remoteRadiatorsSlide,
  heatExchangersSlide,
  coolersSlide,
  hvacCoilsSlide,
  ductingSlide,
  vehicleRadiatorsSlide,
  conveyorSlide,
];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection>
        {/* Heading block: continues the hero (same running fan video) with a white swoosh and a blue wave into the product image */}
        <div id="solutions" className="relative pb-[clamp(110px,13vw,200px)] pt-[14px] md:pt-[18px] md:pt-[18px] max-[860px]:bg-light">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(246_249_252/0.9)_0%,rgb(246_249_252/0.78)_45%,rgb(246_249_252/0)_72%)] [mask-image:linear-gradient(180deg,transparent,#000_30%,#000_55%,transparent)] max-[860px]:hidden" />
          {/* Satin swirl: layered, blurred white ribbons that sweep across the video like the reference artwork */}
          <svg aria-hidden viewBox="0 0 1600 600" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full max-[860px]:hidden">
            <defs>
              <linearGradient id="rbA" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset="0.3" stopColor="#fff" stopOpacity="0.9" />
                <stop offset="0.75" stopColor="#F3F7FB" stopOpacity="0.7" />
                <stop offset="1" stopColor="#fff" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="rbB" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
                <stop offset="0.6" stopColor="#EAF2FA" stopOpacity="0.9" />
                <stop offset="1" stopColor="#C9DDF1" stopOpacity="0.55" />
              </linearGradient>
              <filter id="bl6" x="-5%" y="-30%" width="110%" height="160%">
                <feGaussianBlur stdDeviation="6" />
              </filter>
              <filter id="bl14" x="-5%" y="-30%" width="110%" height="160%">
                <feGaussianBlur stdDeviation="14" />
              </filter>
              <filter id="bl1" x="-5%" y="-30%" width="110%" height="160%">
                <feGaussianBlur stdDeviation="1.2" />
              </filter>
            </defs>
            {/* upper ribbon sweeping down-right from the top */}
            <path d="M380 20C620 70 760 210 1060 230C1300 245 1500 190 1650 120V190C1480 290 1260 330 1000 305C720 280 520 160 380 20Z" fill="url(#rbA)" filter="url(#bl6)" />
            <path d="M400 30C640 80 780 215 1070 232C1300 246 1490 196 1640 130" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="2.5" filter="url(#bl1)" />
            {/* big satin swell rising from the lower left */}
            <path d="M-60 330C220 190 470 250 760 350C1040 445 1360 380 1660 250V600H-60Z" fill="url(#rbB)" filter="url(#bl14)" />
            <path d="M-40 345C230 215 480 270 770 366C1050 458 1360 395 1650 268" fill="none" stroke="#fff" strokeOpacity="0.95" strokeWidth="3" filter="url(#bl6)" />
            {/* soft blue shadow under the swell for depth */}
            <path d="M-40 380C230 260 480 320 780 410C1060 495 1370 440 1650 320" fill="none" stroke="#6F9CCB" strokeOpacity="0.35" strokeWidth="26" filter="url(#bl14)" />
          </svg>
          <svg aria-hidden viewBox="0 0 1600 260" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(150px,19vw,290px)] w-full">
            <defs>
              <linearGradient id="bw" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#EAF2FA" stopOpacity="0" />
                <stop offset="0.3" stopColor="#EAF2FA" stopOpacity="0.7" />
                <stop offset="0.65" stopColor="#D3E4F5" />
                <stop offset="0.88" stopColor="#8DB6E0" />
                <stop offset="1" stopColor="#4F86C4" />
              </linearGradient>
              <filter id="bwb" x="-5%" y="-30%" width="110%" height="160%">
                <feGaussianBlur stdDeviation="16" />
              </filter>
            </defs>
            <path d="M-40 150C240 60 520 170 820 100S1340 20 1640 110V300H-40Z" fill="url(#bw)" filter="url(#bwb)" />
          </svg>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(60px,8vw,120px)] bg-[linear-gradient(180deg,transparent,rgb(79_134_196/0.35))]" />
          <div className="container-x relative" data-reveal>
            <Eyebrow>What we engineer</Eyebrow>
            <h2 id="solutions-title" className="display text-[clamp(30px,3.6vw,56px)]">
              Our Engineering <Hl>Solutions</Hl>
            </h2>
            <span aria-hidden className="mt-3 block h-[3px] w-[min(220px,40%)] bg-[linear-gradient(90deg,#E31E24,transparent)]" />
            <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-[#25384d]">
              A comprehensive range of thermal engineering, cooling and heat recovery solutions for diverse industrial applications.
            </p>
          </div>
        </div>
      </HeroSection>

      <ProductRangeBanner />

      {/* White band between the product image and the first solution: key strengths */}
      <StrengthsStrip />

      <section aria-label="Engineering solutions showcase">
        <ServiceShowcase slides={homeSlides} />
      </section>

      <SolutionsGallery />
      <WasteHeatDemo />
      <AdvantageSection />
      <ContactSection />
      <MobileBar />
    </>
  );
}
