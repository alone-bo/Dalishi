"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, MapPin, Menu, Phone, X } from "lucide-react";
import Logo from "@/components/common/Logo";
import { mainNav, productMenu } from "@/data/navigation";
import { contact } from "@/data/company";
import { products } from "@/data/products";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [productsPinned, setProductsPinned] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
    setProductsPinned(false);
    setMobileProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProductsOpen(false);
        setProductsPinned(false);
        setMobileOpen(false);
      }
    };
    const onPointer = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
        setProductsPinned(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, []);

  const transparent = isHome && !scrolled && !mobileOpen;

  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setProductsOpen(true);
  };
  const scheduleClose = () => {
    if (productsPinned) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setProductsOpen(false), 140);
  };
  const closeDropdown = () => {
    setProductsOpen(false);
    setProductsPinned(false);
  };
  const toggleDropdown = () => {
    if (productsOpen && productsPinned) {
      closeDropdown();
    } else {
      setProductsPinned(true);
      setProductsOpen(true);
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Utility bar */}
        <div
          className={`overflow-hidden bg-graphite text-paper/65 transition-[max-height,opacity] duration-500 ${
            scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
          }`}
        >
          <div className="container-x flex h-10 items-center justify-between gap-4 text-[0.66rem] font-medium tracking-[0.12em] uppercase sm:text-[0.68rem] sm:tracking-[0.14em]">
            <p className="hidden sm:block">Imported &amp; Domestic Granite and Marble — Since 2014</p>
            <p className="whitespace-nowrap sm:hidden">Since 2014 · Yunfu</p>
            <div className="flex shrink-0 items-center gap-5">
              <span className="hidden items-center gap-1.5 lg:flex">
                <MapPin size={12} strokeWidth={1.6} aria-hidden />
                Yunfu, Guangdong, China
              </span>
              <a
                href={contact.phoneHref}
                className="flex items-center gap-1.5 whitespace-nowrap text-paper/85 transition-colors hover:text-brass-light"
              >
                <Phone size={12} strokeWidth={1.6} aria-hidden />
                {contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div
          className={`transition-all duration-500 ${
            transparent
              ? "border-b border-white/12 bg-transparent text-paper"
              : "border-b border-ink/10 bg-paper/95 text-ink shadow-[0_1px_24px_rgba(0,0,0,0.05)] backdrop-blur-md"
          }`}
        >
          <div className="container-x flex h-[4.4rem] items-center justify-between gap-6 lg:h-[5.25rem]">
            <Link href="/" aria-label="BaoTian — Home" className="shrink-0">
              <Logo variant={transparent ? "light" : "dark"} height={transparent ? 42 : 44} priority className="lg:hidden" />
              <Logo variant={transparent ? "light" : "dark"} height={transparent ? 48 : 50} priority className="hidden lg:block" />
            </Link>

            {/* Desktop navigation */}
            <nav aria-label="Main navigation" className="hidden items-center gap-7 xl:gap-9 lg:flex">
              {mainNav.map((item) => {
                if (item.label === "Products") {
                  return (
                    <div
                      key={item.href}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={openDropdown}
                      onMouseLeave={scheduleClose}
                      onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget as Node)) closeDropdown();
                      }}
                    >
                      <div className="flex items-center gap-1.5">
                        <Link
                          href={item.href}
                          className="nav-link"
                          data-active={isActive(pathname, item.href)}
                          onClick={closeDropdown}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-label="Toggle product categories menu"
                          aria-expanded={productsOpen}
                          onClick={toggleDropdown}
                          className="flex h-7 w-6 items-center justify-center opacity-70 transition-opacity hover:opacity-100"
                        >
                          <ChevronDown
                            size={14}
                            strokeWidth={1.8}
                            aria-hidden
                            className={`transition-transform duration-300 ${productsOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                      </div>

                      <div
                        className={`absolute left-1/2 top-full w-[min(1080px,calc(100vw-3rem))] -translate-x-1/2 pt-4 transition-all duration-300 ${
                          productsOpen
                            ? "pointer-events-auto translate-y-0 opacity-100"
                            : "pointer-events-none translate-y-2 opacity-0"
                        }`}
                      >
                        <div className="border border-ink/10 bg-paper p-6 text-ink shadow-[0_30px_80px_rgba(0,0,0,0.18)]">
                          <div className="mb-5 flex items-center justify-between gap-4 border-b border-ink/10 pb-4">
                            <p className="eyebrow eyebrow-no-line">Material Library</p>
                            <p className="text-xs text-ink/50">
                              {products.length} selected materials · {productMenu.length} families
                            </p>
                          </div>
                          <div className="grid grid-cols-4 gap-5">
                            {productMenu.map((cat) => (
                              <Link
                                key={cat.slug}
                                href={cat.href}
                                onClick={closeDropdown}
                                className="group block"
                              >
                                <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep">
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={cat.image}
                                    alt={`${cat.name} materials`}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                                  />
                                </div>
                                <div className="mt-3 flex items-start justify-between gap-2">
                                  <div>
                                    <p className="font-display text-[1.35rem] leading-tight transition-colors group-hover:text-brass">
                                      {cat.name}
                                    </p>
                                    <p className="mt-0.5 text-[0.7rem] tracking-wide text-ink/45">{cat.zh}</p>
                                  </div>
                                  <span className="mt-1 shrink-0 text-[0.68rem] font-semibold tracking-[0.12em] text-ink/40 uppercase">
                                    {cat.count}
                                  </span>
                                </div>
                                {cat.subcategories.length ? (
                                  <p className="mt-2 text-xs leading-relaxed text-ink/55">
                                    {cat.subcategories.map((s) => s.name).join(" · ")}
                                  </p>
                                ) : (
                                  <p className="mt-2 text-xs leading-relaxed text-ink/55">{cat.tagline}</p>
                                )}
                              </Link>
                            ))}
                          </div>
                          <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
                            <p className="text-xs text-ink/50">
                              Need help choosing a material? Our team can suggest options for your drawings.
                            </p>
                            <Link
                              href="/products"
                              onClick={closeDropdown}
                              className="link-arrow !border-ink/25 !pb-1 text-[0.7rem]"
                            >
                              View all materials
                              <ArrowRight size={14} strokeWidth={1.6} aria-hidden />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="nav-link"
                    data-active={isActive(pathname, item.href)}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/contact?intent=quote#inquiry"
                className={`btn btn-sm hidden sm:inline-flex ${transparent ? "btn-light" : "btn-dark"}`}
              >
                Get A Quote
                <ArrowRight size={14} strokeWidth={1.7} aria-hidden />
              </Link>
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
                className={`flex h-11 w-11 items-center justify-center border lg:hidden ${
                  transparent ? "border-paper/30 text-paper" : "border-ink/15 text-ink"
                }`}
              >
                <Menu size={20} strokeWidth={1.6} aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      <div
        className={`fixed inset-0 z-[70] flex flex-col bg-paper text-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          mobileOpen ? "pointer-events-auto translate-x-0 opacity-100" : "pointer-events-none translate-x-full opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-[4.4rem] shrink-0 items-center justify-between border-b border-ink/10 px-5">
          <Link href="/" onClick={() => setMobileOpen(false)} aria-label="BaoTian — Home">
            <Logo variant="dark" height={38} />
          </Link>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
            className="flex h-11 w-11 items-center justify-center border border-ink/15"
          >
            <X size={20} strokeWidth={1.6} aria-hidden />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-5 py-7">
          <ul className="space-y-1">
            {mainNav.map((item) => {
              if (item.label === "Products") {
                return (
                  <li key={item.href} className="border-b border-ink/10 py-2">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="py-2 font-display text-[1.9rem] leading-none"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label="Toggle product categories"
                        aria-expanded={mobileProductsOpen}
                        onClick={() => setMobileProductsOpen((v) => !v)}
                        className="flex h-10 w-10 items-center justify-center border border-ink/10"
                      >
                        <ChevronDown
                          size={17}
                          strokeWidth={1.6}
                          aria-hidden
                          className={`transition-transform duration-300 ${mobileProductsOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>
                    <div
                      className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        mobileProductsOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="grid gap-2 pb-4 pt-3">
                          {productMenu.map((cat) => (
                            <Link
                              key={cat.slug}
                              href={cat.href}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center justify-between border border-ink/10 bg-paper-deep/50 px-4 py-3"
                            >
                              <span>
                                <span className="block text-sm font-semibold">{cat.name}</span>
                                <span className="block text-xs text-ink/50">
                                  {cat.zh} · {cat.count} materials
                                </span>
                              </span>
                              <ArrowRight size={15} strokeWidth={1.6} className="text-ink/45" aria-hidden />
                            </Link>
                          ))}
                          <Link
                            href="/products"
                            onClick={() => setMobileOpen(false)}
                            className="mt-1 px-1 text-[0.72rem] font-semibold tracking-[0.16em] text-brass uppercase"
                          >
                            View all {products.length} materials →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              }
              return (
                <li key={item.href} className="border-b border-ink/10 py-2">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-2 font-display text-[1.9rem] leading-none ${
                      isActive(pathname, item.href) ? "text-brass" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-ink/10 bg-paper-deep/60 px-5 py-5">
          <div className="flex flex-col gap-3">
            <a href={contact.phoneHref} className="flex items-center gap-2 text-sm font-semibold">
              <Phone size={15} strokeWidth={1.6} aria-hidden />
              {contact.phoneDisplay}
              <span className="text-xs font-normal text-ink/50">· {contact.phoneLabel}</span>
            </a>
            <Link
              href="/contact?intent=quote#inquiry"
              onClick={() => setMobileOpen(false)}
              className="btn btn-dark w-full"
            >
              Get A Quote
              <ArrowRight size={15} strokeWidth={1.7} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
