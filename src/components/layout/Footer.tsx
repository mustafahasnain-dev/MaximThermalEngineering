import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageSquareText, Phone } from "lucide-react";
import { services } from "@/content/services";
import { company } from "@/content/company";

export function Footer() {
  const half = Math.ceil(services.length / 2);
  return (
    <footer className="relative bg-navy text-sm text-[#B8C6D6]">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--color-red)_0_62%,var(--color-blue)_62%)]" />
      <div className="container-x grid gap-9 pb-10 pt-[clamp(48px,5vw,72px)] sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        <div>
          <Image src="/images/logo-light.webp" alt={company.name} width={900} height={208} className="mb-5 h-11 w-auto" />
          <p className="mb-5 max-w-[36ch]">{company.description}</p>
          <svg viewBox="0 0 200 60" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-[200px] text-[#3D6A95]" aria-hidden>
            <rect x="40" y="18" width="120" height="26" />
            <path d="M40 18c-14 0-22 6-22 13s8 13 22 13M160 18c14 0 22 6 22 13s-8 13-22 13M36 14v34M164 14v34M60 18V8h12v10M128 44v10h12V44M50 26h100M50 31h100M50 36h100" />
          </svg>
        </div>
        <FooterCol title="Solutions" items={services.slice(0, half)} />
        <FooterCol title="More Solutions" items={services.slice(half)} />
        <div>
          <h2 className="label-head mb-4 text-[13px] tracking-[0.06em] text-white">Contact</h2>
          <ul className="grid gap-3">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-[18px] flex-none text-red" strokeWidth={1.6} aria-hidden />
              <a href={company.phone.href} className="hover:text-white">{company.phone.display}</a>
            </li>
            <li className="flex gap-3">
              <MessageSquareText className="mt-0.5 size-[18px] flex-none text-red" strokeWidth={1.6} aria-hidden />
              <Link href="/contact#quote" className="hover:text-white">Send an enquiry</Link>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-[18px] flex-none text-red" strokeWidth={1.6} aria-hidden />
              <address className="not-italic">{company.locations[0].address}</address>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-white/12 py-4.5 text-[13px]">
        <span>© {new Date().getFullYear()} {company.name}. All Rights Reserved.</span>
        <nav aria-label="Footer" className="flex gap-5">
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/projects" className="hover:text-white">Projects</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: typeof services }) {
  return (
    <div>
      <h2 className="label-head mb-4 text-[13px] tracking-[0.06em] text-white">{title}</h2>
      <ul className="grid gap-2.5">
        {items.map((s) => (
          <li key={s.slug}>
            <Link href={`/solutions/${s.slug}`} className="transition-colors hover:text-white">
              {s.shortName}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
