"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { navigationConfig } from "@/config/navigation";
import { schoolConfig } from "@/config/school";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const solidNav = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solidNav
          ? "border-b border-brand-border bg-white/95 shadow-subtle backdrop-blur-md"
          : "bg-gradient-to-b from-black/75 via-black/35 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 focus:outline-none"
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-brand-amber-bright/80 bg-white transition-transform duration-300 group-hover:scale-105">
            <Image
              src={schoolConfig.logo.src}
              alt={schoolConfig.logo.alt}
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span
              className={`font-display whitespace-nowrap text-base font-extrabold leading-tight tracking-tight transition-colors sm:text-lg ${
                solidNav ? "text-brand-charcoal" : "text-white"
              }`}
            >
              {schoolConfig.name}
            </span>
            <span
              className={`whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${
                solidNav ? "text-brand-crimson" : "text-brand-amber-bright"
              }`}
            >
              Ishwarpur • Maharashtra
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary"
          className="hidden flex-1 items-center justify-center gap-0.5 xl:flex 2xl:gap-1"
        >
          {navigationConfig.mainNav.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            const hasChildren = Boolean(item.children?.length);

            return (
              <div
                key={item.label}
                className="relative flex items-center"
                onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                onMouseLeave={() => hasChildren && setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`relative inline-flex h-10 items-center gap-1 whitespace-nowrap px-2.5 text-[12.5px] font-semibold tracking-wide transition-colors 2xl:px-3.5 2xl:text-[13px] ${
                    solidNav
                      ? active
                        ? "text-brand-crimson"
                        : "text-brand-charcoal hover:text-brand-crimson"
                      : active
                      ? "text-brand-amber-bright"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {hasChildren && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  )}
                  {active && (
                    <span
                      className={`absolute bottom-0 left-2.5 right-2.5 h-[2px] 2xl:left-3.5 2xl:right-3.5 ${
                        solidNav ? "bg-brand-crimson" : "bg-brand-amber-bright"
                      }`}
                    />
                  )}
                </Link>

                <AnimatePresence>
                  {hasChildren && openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full mt-2 w-72 border border-brand-border bg-white p-2 shadow-editorial"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block p-3.5 transition-colors hover:bg-brand-ivory"
                        >
                          <div className="font-display text-sm font-bold text-brand-charcoal">
                            {child.label}
                          </div>
                          <div className="mt-0.5 text-xs leading-relaxed text-brand-slate">
                            {child.description}
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href={navigationConfig.cta.href}
            className={`hidden whitespace-nowrap items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-all sm:inline-flex ${
              solidNav
                ? "bg-brand-crimson text-white hover:bg-brand-crimson-dark"
                : "bg-brand-amber-bright text-brand-ink hover:bg-white"
            }`}
          >
            <span>Admissions</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center border transition-colors xl:hidden ${
              solidNav
                ? "border-brand-border bg-white text-brand-charcoal"
                : "border-white/30 bg-black/25 text-white"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-brand-border bg-white xl:hidden"
          >
            <div className="max-h-[calc(100vh-5rem)] space-y-1 overflow-y-auto px-5 py-6">
              {navigationConfig.mainNav.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = mobileExpanded === item.label;

                return (
                  <div key={item.label} className="border-b border-brand-border/60 pb-1 last:border-none">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        className="font-display flex-1 py-3 text-base font-bold text-brand-charcoal hover:text-brand-crimson"
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                          aria-label={`Toggle ${item.label} submenu`}
                          className="p-2 text-brand-slate"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                          />
                        </button>
                      )}
                    </div>
                    {hasChildren && isExpanded && (
                      <div className="mb-3 ml-2 space-y-1 border-l-2 border-brand-crimson pl-4">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block py-1.5 text-sm text-brand-slate hover:text-brand-crimson"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              <div className="pt-4">
                <Link
                  href={navigationConfig.cta.href}
                  className="flex w-full items-center justify-center gap-2 bg-brand-crimson px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white"
                >
                  <span>Enquire for Admission</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
