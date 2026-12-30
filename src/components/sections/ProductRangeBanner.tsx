import Image from "next/image";

const ALT =
  "Maxim product range: remote radiators, diesel and gas engine mounted radiators, shell and tube type heat exchangers, oil coolers and HVAC coils";

/** Smooth rolling-hill edge (viewBox 1440x80) shared by the image mask and its glowing rim. */
const EDGE = "M0 80C150 72 250 8 420 6C650 3 800 42 1000 32C1200 22 1330 8 1440 30";

/** Full-width product line-up banner under the hero: portrait artwork on phones, landscape from tablet up. */
export function ProductRangeBanner() {
  return (
    <section aria-label="Our product range" className="relative z-10 -mt-[70px] md:-mt-[130px]">
      <div className="product-wave">
        <Image src="/images/product-range-mobile-v2.webp" alt={ALT} width={1086} height={1448} sizes="100vw" className="mx-auto h-auto w-full md:hidden" />
        <Image src="/images/product-range-desktop-v2.webp" alt={ALT} width={1755} height={896} sizes="100vw" className="mx-auto hidden h-auto w-full md:block" />
      </div>
      {/* Soft light haze along the curved top edge (blurred, no hard line) */}
      <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 h-[48px] w-full overflow-visible md:h-[80px]">
        <defs>
          <filter id="rimGlow" x="-5%" y="-100%" width="110%" height="300%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <path d={EDGE} fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="30" vectorEffect="non-scaling-stroke" filter="url(#rimGlow)" />
      </svg>
    </section>
  );
}
