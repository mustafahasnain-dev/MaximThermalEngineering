"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { mainNav } from "@/content/navigation";
import { services } from "@/content/services";
import { company } from "@/content/company";
import { buttonClass } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { DesktopHeader } from "@/components/layout/DesktopHeader";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change (state adjustment during render, per React guidance).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setDrawer(false);
    setDropOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawer(false);
        setDropOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawer]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <DesktopHeader />
      <header
        className={`sticky top-0 z-50 lg:hidden border-b border-white/75 bg-[linear-gradient(180deg,rgb(255_255_255/0.66),rgb(255_255_255/0.46))] backdrop-blur-[16px] backdrop-saturate-[1.9] transition-shadow duration-300 ${
          scrolled
            ? "shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_10px_34px_-14px_rgb(3_18_38/0.45)]"
            : "shadow-[inset_0_1px_0_rgb(255_255_255/0.9)]"
        }`}
      >
        <div className="container-x flex h-16 items-center gap-7 lg:h-[76px]">
          <Link href="/" className="relative flex flex-none items-center lg:pr-7" aria-label={`${company.name} — home`}>
            <Image src="/images/logo-dark.webp" alt={company.name} width={900} height={208} priority className="h-[40px] w-auto lg:h-[52px]" />
            <span aria-hidden className="absolute right-0 top-1/2 hidden h-[34px] w-0.5 -translate-y-1/2 bg-[linear-gradient(var(--color-red)_0_60%,var(--color-blue)_60%)] lg:block" />
          </Link>

          <nav aria-label="Primary" className="hidden flex-1 justify-center xl:flex">
            <ul className="flex items-center gap-[clamp(14px,1.8vw,30px)]">
              {mainNav.map((item) =>
                item.href === "/solutions" ? (
                  <li
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => {
                      window.clearTimeout(closeTimer.current);
                      setDropOpen(true);
                    }}
                    onMouseLeave={() => {
                      closeTimer.current = window.setTimeout(() => setDropOpen(false), 160);
                    }}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) setDropOpen(false);
                    }}
                  >
                    <div className="flex items-center">
                      <NavLink href={item.href} active={isActive(item.href)}>
                        {item.label}
                      </NavLink>
                      <button
                        type="button"
                        aria-label="Show all solutions"
                        aria-expanded={dropOpen}
                        aria-controls="solutions-menu"
                        onClick={() => setDropOpen((o) => !o)}
                        className="grid size-7 place-items-center text-navy hover:text-red"
                      >
                        <ChevronDown className={`size-4 transition-transform ${dropOpen ? "rotate-180" : ""}`} strokeWidth={2.2} />
                      </button>
                    </div>
                    <div
                      id="solutions-menu"
                      className={`absolute left-1/2 top-[calc(100%-6px)] grid w-[min(640px,80vw)] -translate-x-1/2 grid-cols-2 gap-x-4 border border-t-[3px] border-line border-t-red bg-white p-4 shadow-[var(--shadow-panel)] transition-[opacity,transform,visibility] duration-200 ${
                        dropOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"
                      }`}
                    >
                      {services.map((s, i) => (
                        <Link
                          key={s.slug}
                          href={`/solutions/${s.slug}`}
                          className="flex items-center gap-3 p-2.5 text-sm font-semibold transition-colors hover:bg-light hover:text-red"
                        >
                          <span className="label-head w-6 text-xs text-blue">{String(i + 1).padStart(2, "0")}</span>
                          {s.shortName}
                        </Link>
                      ))}
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <NavLink href={item.href} active={isActive(item.href)}>
                      {item.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="ml-auto flex flex-none items-center gap-3 xl:ml-0">
            <Link href="/contact#quote" className={`${buttonClass("primary")} !min-h-[42px] !px-[18px] !text-[12.5px] max-sm:hidden`}>
              Request a Quote <ArrowRight className="size-4" strokeWidth={2.2} aria-hidden />
            </Link>
            <button
              ref={menuBtn}
              type="button"
              className="grid size-11 place-items-center text-navy hover:bg-light hover:text-red xl:hidden"
              aria-label="Open menu"
              aria-expanded={drawer}
              aria-controls="mobile-drawer"
              onClick={() => setDrawer(true)}
            >
              <Menu className="size-6" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] bg-navy/55 transition-opacity duration-300 ${drawer ? "visible opacity-100" : "invisible opacity-0"}`}
        onClick={() => setDrawer(false)}
        aria-hidden
      />
      <aside
        id="mobile-drawer"
        aria-label="Mobile menu"
        inert={!drawer}
        className={`fixed inset-y-0 right-0 z-[70] flex w-[min(420px,100%)] flex-col overflow-y-auto overscroll-contain bg-white transition-transform duration-[450ms] ease-[var(--ease-brand)] ${
          drawer ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line py-3 pl-5 pr-4">
          <Image src="/images/logo-dark.webp" alt={company.name} width={900} height={208} className="h-8 w-auto" />
          <button type="button" className="grid size-11 place-items-center hover:text-red" aria-label="Close menu" onClick={() => { setDrawer(false); menuBtn.current?.focus(); }}>
            <X className="size-6" strokeWidth={1.6} />
          </button>
        </div>
        <nav aria-label="Mobile" className="px-5 py-2">
          <button
            type="button"
            aria-expanded={subOpen}
            aria-controls="drawer-solutions"
            onClick={() => setSubOpen((o) => !o)}
            className="label-head flex w-full items-center justify-between border-b border-line py-4 text-left text-[17px]"
          >
            Solutions <ChevronDown className={`size-5 transition-transform ${subOpen ? "rotate-180" : ""}`} />
          </button>
          <div id="drawer-solutions" className={`grid transition-[grid-template-rows] duration-300 ${subOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden">
              <Link href="/solutions" className="block border-l-2 border-line py-2.5 pl-3.5 text-[15px] font-semibold text-muted hover:border-red hover:text-red">
                All solutions
              </Link>
              {services.map((s, i) => (
                <Link key={s.slug} href={`/solutions/${s.slug}`} className="block border-l-2 border-line py-2.5 pl-3.5 text-[15px] font-semibold text-muted hover:border-red hover:text-red">
                  {String(i + 1).padStart(2, "0")} — {s.shortName}
                </Link>
              ))}
            </div>
          </div>
          {mainNav.filter((n) => n.href !== "/solutions").map((n) => (
            <Link key={n.href} href={n.href} className={`label-head flex border-b border-line py-4 text-[17px] ${isActive(n.href) ? "text-red" : ""}`}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto grid gap-3.5 bg-light p-5">
          <a href={company.phone.href} className="flex items-center gap-2.5 font-bold">
            <Phone className="size-5 text-red" strokeWidth={1.6} /> {company.phone.display}
          </a>
          <Link href="/contact#quote" className={buttonClass("primary")}>
            Request a Quote <ArrowRight className="size-[18px]" strokeWidth={2.2} aria-hidden />
          </Link>
        </div>
      </aside>
    </>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`label-head relative inline-flex h-[76px] items-center text-[13px] transition-colors after:absolute after:inset-x-0 after:bottom-[calc(50%-18px)] after:h-0.5 after:origin-left after:bg-red after:transition-transform after:duration-300 hover:text-red hover:after:scale-x-100 ${
        active ? "text-red after:scale-x-100" : "text-navy after:scale-x-0"
      }`}
    >
      {children}
    </Link>
  );
}
