"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MessageCircle, Phone, Send, X } from "lucide-react";
import { company } from "@/content/company";

/** Desktop and tablet: floating contact button. Phones already have the Call / WhatsApp bar. */
export function FloatingContact() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  const row = "flex items-center gap-3 px-4 py-3.5 text-[14px] font-semibold text-navy hover:bg-light";

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden flex-col items-end gap-3 md:flex">
      {open && (
        <div id="contact-menu" onClick={() => setOpen(false)} className="w-64 divide-y divide-line border border-line bg-white shadow-[0_18px_40px_-12px_rgb(6_24_44/0.4)]">
          <a href={`https://wa.me/${company.phone.whatsapp}`} target="_blank" rel="noopener noreferrer" className={row}>
            <MessageCircle className="size-5 text-[#16A34A]" aria-hidden /> Chat on WhatsApp
          </a>
          <a href={company.phone.href} className={row}>
            <Phone className="size-5 text-red" aria-hidden /> {company.phone.display}
          </a>
          <Link href="/contact#quote" className={row}>
            <Send className="size-5 text-blue" aria-hidden /> Send an enquiry
          </Link>
        </div>
      )}
      <button type="button" aria-label={open ? "Close contact options" : "Contact us"} title="Contact us" aria-expanded={open} aria-controls="contact-menu" onClick={() => setOpen((v) => !v)} className="grid size-14 place-items-center rounded-full border-2 border-white bg-red text-white shadow-[0_10px_26px_-8px_rgb(6_24_44/0.6)]">
        {open ? <X className="size-6" aria-hidden /> : <MessageCircle className="size-6" aria-hidden />}
      </button>
    </div>
  );
}
