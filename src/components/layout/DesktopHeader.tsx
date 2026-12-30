"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { mainNav } from "@/content/navigation";
import { services } from "@/content/services";
import { company } from "@/content/company";

const whatsapp = `https://wa.me/${company.phone.whatsapp}`;

const chip =
  "inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-4 py-1.5 text-[12px] font-bold text-white transition-colors hover:bg-white hover:text-navy";

/** Desktop header: a floating glass pill (menu left, logo centre, actions right) with a full-screen menu. */
export function DesktopHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Close the menu on route change (state adjustment during render, per React guidance).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const icon = `grid size-9 place-items-center rounded-full border transition-colors ${
    open ? "border-white/45 bg-white/20 text-white hover:bg-white hover:text-navy" : "border-transparent text-navy hover:bg-white hover:text-red"
  }`;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[55] hidden px-1.5 pt-[18px] lg:block">
      {/* Full-screen menu */}
      <div
        id="desktop-menu"
        inert={!open}
        className={`pointer-events-auto fixed inset-0 overflow-y-auto bg-navy/80 text-white backdrop-blur-[28px] transition-[opacity,visibility] duration-300 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="px-7 pb-10 pt-[104px]">
          <div className="grid grid-cols-[1fr_2.6fr_1fr] gap-10">
            <nav aria-label="Primary">
              <ul className="grid gap-3 text-[16px] font-bold">
                {[{ label: "Home", href: "/" }, ...mainNav.slice(0, 3)].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={close} className="hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="mb-4 text-[16px] font-bold">Our solutions</p>
              <ul className="grid grid-cols-3 gap-x-8 gap-y-2.5 text-[14px]">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/solutions/${s.slug}`} onClick={close} className="hover:underline">
                      {s.shortName}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/solutions" onClick={close} className="italic hover:underline">
                    See all
                  </Link>
                </li>
              </ul>
            </div>
            <ul className="grid content-start gap-3 text-[16px] font-bold">
              {mainNav.slice(3).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={close} className="hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16 grid max-w-[900px] grid-cols-[minmax(0,360px)_1fr] gap-16">
            <div className="grid gap-9">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[13px] font-bold">
                  Sales support
                  <span className="block text-[11px] font-normal">{company.phone.display}</span>
                </p>
                <div className="flex gap-2.5">
                  <a href={company.phone.href} className={chip}>
                    <Phone className="size-4" aria-hidden /> Call
                  </a>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={chip}>
                    <MessageCircle className="size-4" aria-hidden /> Chat
                  </a>
                </div>
              </div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-[13px] font-bold">Have a requirement?</p>
                <Link href="/contact#quote" onClick={close} className={chip}>
                  Submit request
                </Link>
              </div>
            </div>
            <div>
              <p className="mb-2.5 text-[13px] font-bold">Our locations</p>
              <ul className="grid gap-2 text-[12px]">
                {company.locations.map((l) => (
                  <li key={l.label}>
                    <span className="font-bold">{l.label}:</span> {l.address}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Glass pill */}
      <div
        className={`pointer-events-auto relative grid h-[60px] grid-cols-[1fr_auto_1fr] items-center rounded-[25px] px-5 transition-[background-color,box-shadow] duration-300 ${
          open
            ? ""
            : "bg-white/60 shadow-[inset_1px_-1px_0_rgb(255_255_255/0.7),inset_-1px_1px_0_rgb(255_255_255/0.8),inset_0_0_20px_10px_rgb(7_27_50/0.07),0_10px_30px_-18px_rgb(3_18_38/0.5)] backdrop-blur-[20px]"
        }`}
      >
        <div className="flex items-center gap-2">
          <Link href="/" onClick={close} aria-label={`${company.name} — home`} className="grid size-10 place-items-center rounded-full bg-white shadow-[0_0_0_2px_rgb(227_30_36/0.55)]">
            {/* The chevron mark, cropped from the left edge of the logo. */}
            <span aria-hidden className="block h-[20px] w-[24px] bg-[url(/images/logo-dark.webp)] bg-[length:auto_25px] bg-left-top bg-no-repeat" />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="desktop-menu"
            onClick={() => setOpen((v) => !v)}
            className={icon}
          >
            {open ? <X className="size-6" aria-hidden /> : <ChevronDown className="size-6" aria-hidden />}
          </button>
        </div>

        <Link href="/" onClick={close} aria-label={`${company.name} — home`}>
          <Image src={open ? "/images/logo-light.webp" : "/images/logo-dark.webp"} alt={company.name} width={900} height={208} priority className="h-[42px] w-auto" />
        </Link>

        <div className="flex items-center justify-end gap-2.5">
          <Link href="/contact#quote" onClick={close} className="mr-3 rounded-full bg-red px-4 py-1.5 text-[12px] font-bold text-white transition-colors hover:bg-red-dark">
            Get a Quote
          </Link>
          <a href={company.phone.href} aria-label={`Call ${company.phone.display}`} title="Call us" className={icon}>
            <Phone className="size-[18px]" strokeWidth={1.6} aria-hidden />
          </a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="WhatsApp" className={icon}>
            <MessageCircle className="size-[18px]" strokeWidth={1.6} aria-hidden />
          </a>
          <Link href="/contact" onClick={close} aria-label="Our locations" title="Locations" className={icon}>
            <MapPin className="size-[18px]" strokeWidth={1.6} aria-hidden />
          </Link>
        </div>
      </div>
    </header>
  );
}
