import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/common/Logo";
import { company, contact } from "@/data/company";
import { footerProductLinks, footerQuickLinks } from "@/data/navigation";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="noise relative overflow-hidden bg-graphite text-paper">
      <div className="container-x pt-20 pb-10 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="BaoTian — Home" className="inline-block">
              <Logo variant="light" height={56} />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/60">
              Professional natural stone supplier and manufacturer. Imported and domestic granite, marble, luxury stone
              and sintered slabs — delivered through one indoor and outdoor stone supply chain.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 border border-paper/15 px-3 py-2 text-[0.66rem] font-semibold tracking-[0.16em] text-paper/60 uppercase">
              Est. 2014 · Yunfu, Guangdong
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[0.7rem] font-sans font-semibold tracking-[0.2em] text-paper/45 uppercase">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {footerQuickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-paper/72 transition-colors hover:text-brass-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[0.7rem] font-sans font-semibold tracking-[0.2em] text-paper/45 uppercase">
              Product Categories
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {footerProductLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-paper/72 transition-colors hover:text-brass-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[0.7rem] font-sans font-semibold tracking-[0.2em] text-paper/45 uppercase">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <Phone size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-brass-light" aria-hidden />
                <span>
                  <a href={contact.phoneHref} className="block font-medium text-paper transition-colors hover:text-brass-light">
                    {contact.phoneDisplay}
                  </a>
                  <span className="mt-0.5 block text-xs text-paper/45">{contact.phoneLabel}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-brass-light" aria-hidden />
                <span>
                  {contact.email ? (
                    <a href={`mailto:${contact.email}`} className="text-paper transition-colors hover:text-brass-light">
                      {contact.email}
                    </a>
                  ) : (
                    <span className="text-paper/70">Email: {contact.emailDisplay}</span>
                  )}
                  <span className="mt-0.5 block text-xs text-paper/45">Use the inquiry form or hotline meanwhile</span>
                </span>
              </li>
              <li className="flex gap-3">
                <MapPin size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-brass-light" aria-hidden />
                <span className="text-paper/72">
                  {company.location.district}, {company.location.city}
                  <span className="block text-xs text-paper/45">{company.location.province}, {company.location.country}</span>
                </span>
              </li>
            </ul>
            <Link href="/contact#inquiry" className="link-arrow link-arrow-light mt-7 !text-[0.7rem]">
              Send an inquiry
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden />
            </Link>
          </div>
        </div>

        <div className="hairline-light mt-16" />
        <div className="flex flex-col gap-4 pt-6 text-xs text-paper/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {company.brand} · {company.legalNameEn}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Imagery: BaoTian company profile &amp; Unsplash</span>
            <Link href="/credits" className="transition-colors hover:text-brass-light">
              Image credits &amp; licensing
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
