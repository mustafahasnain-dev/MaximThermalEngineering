"use client";

import { useEffect, useRef } from "react";

const DOTS = 16;
const CLICKABLE = "a[href],button,[role=button],summary,label,select,input[type=submit],input[type=checkbox],input[type=radio]";
const TYPING = "textarea,input:not([type=submit]):not([type=checkbox]):not([type=radio])";

/** Pointer with a hot (red) to cold (blue) trail. Follows the mouse, or the finger while it touches and scrolls. */
export function CursorTrail() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = Array.from(el.children) as HTMLElement[];
    const head = dots[dots.length - 1];
    const trail = dots.slice(0, -1).reverse();
    const points = trail.map(() => ({ x: 0, y: 0 }));
    let x = 0, y = 0, frame = 0, shown = false, fade = 0;

    const place = (d: HTMLElement, px: number, py: number) => {
      d.style.transform = `translate3d(${px}px,${py}px,0) translate(-50%,-50%)`;
    };
    const tick = () => {
      let tx = x, ty = y, moving = false;
      points.forEach((p, i) => {
        p.x += (tx - p.x) * 0.45;
        p.y += (ty - p.y) * 0.45;
        if (Math.abs(tx - p.x) + Math.abs(ty - p.y) > 0.3) moving = true;
        place(trail[i], p.x, p.y);
        tx = p.x;
        ty = p.y;
      });
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const show = (on: boolean) => {
      shown = on;
      el.style.opacity = on ? "1" : "0";
      document.documentElement.classList.toggle("cursor-trail", on);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return; // fingers are handled by the touch events below
      window.clearTimeout(fade);
      x = e.clientX;
      y = e.clientY;
      const target = e.target as Element;
      if (target.closest?.(TYPING)) return show(false);
      if (!shown) {
        points.forEach((p) => Object.assign(p, { x, y }));
        show(true);
      }
      head.dataset.over = target.closest?.(CLICKABLE) ? "true" : "false";
      place(head, x, y);
      if (!still && !frame) frame = requestAnimationFrame(tick);
    };
    // Touch events keep arriving while the page scrolls under the finger; pointer events do not.
    const touch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      window.clearTimeout(fade);
      x = t.clientX;
      y = t.clientY;
      if (!shown) {
        points.forEach((p) => Object.assign(p, { x, y }));
        show(true);
      }
      head.dataset.over = "false";
      place(head, x, y);
      if (!still && !frame) frame = requestAnimationFrame(tick);
    };
    const lift = () => {
      window.clearTimeout(fade);
      fade = window.setTimeout(() => show(false), 500);
    };
    const leave = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const to = e.relatedTarget as Element | null;
      if (!to || to.tagName === "IFRAME") show(false);
    };

    if (still) trail.forEach((d) => (d.style.display = "none"));
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave);
    window.addEventListener("touchstart", touch, { passive: true });
    window.addEventListener("touchmove", touch, { passive: true });
    window.addEventListener("touchend", lift, { passive: true });
    window.addEventListener("touchcancel", lift, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
      window.removeEventListener("touchstart", touch);
      window.removeEventListener("touchmove", touch);
      window.removeEventListener("touchend", lift);
      window.removeEventListener("touchcancel", lift);
      window.clearTimeout(fade);
      cancelAnimationFrame(frame);
      show(false);
    };
  }, []);

  return (
    <>
      <style>{"html.cursor-trail,html.cursor-trail *{cursor:none!important}"}</style>
      <div ref={root} aria-hidden className="pointer-events-none fixed inset-0 z-[2147483647] overflow-hidden opacity-0">
        {Array.from({ length: DOTS }, (_, k) => {
          const i = DOTS - 1 - k; // 0 is nearest the pointer and painted on top
          const size = 2 * (11 - i * 0.6);
          return (
            <span
              key={i}
              className="absolute left-0 top-0 rounded-full"
              style={{ width: size, height: size, opacity: 1 - i / 17, background: `hsl(${i < 8 ? 358 - i * 2 : 212} 85% 55%)` }}
            />
          );
        })}
        <span className="absolute left-0 top-0 size-[18px] rounded-full border-[2.5px] border-white bg-red shadow-[0_1px_6px_rgb(0_0_0/0.45)] transition-[width,height] duration-150 data-[over=true]:size-[30px]" />
      </div>
    </>
  );
}
