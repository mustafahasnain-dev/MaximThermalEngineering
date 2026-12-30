"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Site-wide scroll reveal. Any element with `data-reveal` fades/slides in once.
 * Mounted once in the root layout; re-scans on every route change and cleans up via gsap.context.
 * Optional `data-reveal="stagger"` reveals direct children in sequence.
 */
export function RevealAnimation() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const root = document.documentElement;
      if (prefersReducedMotion()) {
        root.classList.remove("motion-ready");
        return;
      }
      root.classList.add("motion-ready");

      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        const stagger = el.dataset.reveal === "stagger";
        const targets = stagger ? Array.from(el.children) : el;
        if (stagger) gsap.set(el, { opacity: 1 });
        gsap.fromTo(
          targets,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: stagger ? 0.09 : 0,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      // Draw-on icons (svg strokes) inside [data-draw]
      document.querySelectorAll<SVGElement>("[data-draw] svg").forEach((svg) => {
        const shapes = svg.querySelectorAll("path,rect,circle");
        shapes.forEach((s) => s.setAttribute("pathLength", "1"));
        gsap.fromTo(
          shapes,
          { strokeDasharray: 1, strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut", scrollTrigger: { trigger: svg, start: "top 85%", once: true } },
        );
      });

      ScrollTrigger.refresh();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
