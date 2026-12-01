"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "./BrandLogo";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  MenuIcon,
  ServiceIcon,
  XIcon,
} from "./Icons";
import { mainNavItems, serviceNavItems } from "@/lib/siteConfig";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-border-warm bg-white/95 backdrop-blur-md shadow-soft"
          : "border-border-warm/80 bg-warm/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
          aria-label="Pixelytics Solutions — Home"
        >
          <BrandLogo variant="dark" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {mainNavItems.map((item) => {
            if ("hasDropdown" in item && item.hasDropdown) {
              const active = isActive("/services");
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <div className="relative flex items-center">
                    <Link
                      href={item.href}
                      className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                        active
                          ? "font-semibold text-ember-700"
                          : "text-charcoal hover:text-ember"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((o) => !o)}
                      aria-expanded={dropdownOpen}
                      aria-controls="services-dropdown-menu"
                      aria-label="Toggle Services submenu"
                      className={`-ml-2 rounded-md p-1.5 transition-colors ${
                        active
                          ? "text-ember-700"
                          : "text-neutral-grey hover:text-charcoal"
                      }`}
                    >
                      <ChevronDownIcon
                        size={15}
                        className={`transition-transform duration-200 ${
                          dropdownOpen ? "rotate-180 text-ember" : ""
                        }`}
                      />
                    </button>
                    {active && (
                      <span
                        className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-ember"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Smooth CSS Dropdown Panel */}
                  <div
                    id="services-dropdown-menu"
                    className={`absolute left-1/2 top-full w-[396px] -translate-x-1/2 pt-2.5 transition-all duration-200 ${
                      dropdownOpen
                        ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                        : "pointer-events-none -translate-y-1.5 scale-[0.98] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-border-warm bg-white p-2.5 shadow-xl shadow-charcoal/10">
                      <div className="space-y-1">
                        {serviceNavItems.map((svc) => {
                          const slug = svc.href.split("/").pop() || "";
                          const svcActive = pathname === svc.href;
                          return (
                            <Link
                              key={svc.href}
                              href={svc.href}
                              className={`group flex items-start gap-3 rounded-xl p-3 transition-colors ${
                                svcActive
                                  ? "bg-ember-50 text-charcoal"
                                  : "text-charcoal hover:bg-warm"
                              }`}
                            >
                              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ember/10 text-ember transition-colors group-hover:bg-ember group-hover:text-white">
                                <ServiceIcon slug={slug} size={18} />
                              </span>
                              <span className="block">
                                <span className="block text-sm font-semibold text-charcoal group-hover:text-ember-700">
                                  {svc.label}
                                </span>
                                <span className="mt-0.5 block text-xs leading-relaxed text-neutral-grey">
                                  {svc.summary}
                                </span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                      <div className="mt-2 border-t border-border-warm pt-2">
                        <Link
                          href="/services"
                          className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-ember-700 transition-colors hover:bg-ember-50"
                        >
                          <span>View All Services</span>
                          <ArrowRightIcon size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "font-semibold text-ember-700"
                    : "text-charcoal hover:text-ember"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-3.5 bottom-0.5 h-0.5 rounded-full bg-ember"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center lg:flex">
          <Link
            href="/contact"
            className="btn-sheen group inline-flex items-center gap-2 rounded-xl bg-ember px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-ember/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-ember-700 active:scale-[0.98]"
          >
            <span>Discuss Your Project</span>
            <ArrowRightIcon
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-warm bg-white text-charcoal transition-colors hover:border-ember hover:text-ember lg:hidden"
        >
          {mobileOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border-warm bg-white shadow-lg lg:hidden"
        >
          <div className="px-4 pb-6 pt-4">
            <nav aria-label="Mobile navigation" className="space-y-1">
              {mainNavItems.map((item) => {
                if ("hasDropdown" in item && item.hasDropdown) {
                  return (
                    <div key={item.href} className="rounded-xl">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          className={`flex-1 rounded-xl px-3.5 py-2.5 text-base font-medium ${
                            isActive("/services")
                              ? "font-semibold text-ember-700"
                              : "text-charcoal hover:text-ember"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((o) => !o)}
                          aria-expanded={mobileServicesOpen}
                          aria-label="Expand Services links"
                          className="rounded-lg p-2.5 text-neutral-grey hover:bg-warm hover:text-ember"
                        >
                          <ChevronDownIcon
                            size={18}
                            className={`transition-transform duration-200 ${
                              mobileServicesOpen ? "rotate-180 text-ember" : ""
                            }`}
                          />
                        </button>
                      </div>
                      {mobileServicesOpen && (
                        <div className="ml-3 mt-1 space-y-1 border-l-2 border-ember/40 pl-4">
                          {serviceNavItems.map((svc) => (
                            <Link
                              key={svc.href}
                              href={svc.href}
                              className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                                pathname === svc.href
                                  ? "bg-ember-50 font-semibold text-ember-700"
                                  : "text-neutral-grey hover:bg-warm hover:text-charcoal"
                              }`}
                            >
                              {svc.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                      isActive(item.href)
                        ? "bg-ember-50 font-semibold text-ember-700"
                        : "text-charcoal hover:bg-warm hover:text-ember"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-5 border-t border-border-warm pt-5">
              <Link
                href="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-ember px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-ember-700"
              >
                <span>Discuss Your Project</span>
                <ArrowRightIcon size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
