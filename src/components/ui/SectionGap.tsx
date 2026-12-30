/** Empty spacer band between sections: plain white, with a coloured (brand blue) shadow falling inward from the top and bottom borders. */
export function SectionGap({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`h-[100px] bg-white shadow-[inset_0_10px_14px_-6px_rgb(8_120_201/0.6),inset_0_-10px_14px_-6px_rgb(8_120_201/0.6)] md:h-[200px] md:shadow-[inset_0_22px_28px_-10px_rgb(8_120_201/0.6),inset_0_-22px_28px_-10px_rgb(8_120_201/0.6)] ${className}`}
    />
  );
}
