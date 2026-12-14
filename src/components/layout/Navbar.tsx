"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { StoneworksBrandLockup } from "@/components/brand/StoneworksLogo";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { ModernButton } from "@/components/ui/ModernButton";
import { COMPANY } from "@/config/company";
import { SERVICE_PILLARS, SERVICES } from "@/data/services";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesDropdownOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesDropdownOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center border-b-2 py-2 text-sm font-medium transition-colors ${
      active
        ? "border-gold text-ink font-semibold"
        : "border-transparent text-slate-body hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-hairline/70 bg-canvas/95 backdrop-blur-md">
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="py-1 transition-opacity hover:opacity-90"
          aria-label={`${COMPANY.legalName} Home`}
        >
          <StoneworksBrandLockup variant="light" showRc={false} compact />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary Navigation"
        >
          <Link href="/" className={navLinkClass(pathname === "/")}>
            Home
          </Link>
          <Link href="/about" className={navLinkClass(pathname === "/about")}>
            About
          </Link>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <div className="inline-flex items-center gap-1">
              <Link
                href="/services"
                onClick={() => setServicesDropdownOpen(false)}
                className={navLinkClass(pathname.startsWith("/services"))}
              >
                Services
              </Link>
              <button
                type="button"
                onClick={() => setServicesDropdownOpen((prev) => !prev)}
                aria-label="Toggle services menu"
                aria-expanded={servicesDropdownOpen}
                aria-haspopup="true"
                className="p-1 text-slate-body transition-colors hover:text-ink"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    servicesDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {servicesDropdownOpen && (
              <div className="absolute left-1/2 top-full z-50 w-[640px] -translate-x-1/2 pt-3">
                <div className="rounded-2xl border border-hairline bg-canvas p-6 shadow-xl">
                  <div className="mb-4 flex items-center justify-between border-b border-hairline pb-3">
                    <p className="text-xs font-bold uppercase tracking-widest text-bronze-deep">
                      Core Solutions
                    </p>
                    <Link
                      href="/services"
                      onClick={() => setServicesDropdownOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-ink underline decoration-gold underline-offset-4 hover:text-bronze-deep"
                    >
                      All Services
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-3 gap-5">
                    {SERVICE_PILLARS.map((pillar) => {
                      const items = SERVICES.filter(
                        (svc) => svc.pillarId === pillar.id
                      );
                      return (
                        <div key={pillar.id}>
                          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-muted">
                            {pillar.shortLabel}
                          </p>
                          <ul className="space-y-1.5">
                            {items.map((svc) => (
                              <li key={svc.slug}>
                                <Link
                                  href={`/services/${svc.slug}`}
                                  onClick={() => setServicesDropdownOpen(false)}
                                  className="group flex items-start gap-2 rounded-xl p-2 text-xs font-medium text-ink transition-colors hover:bg-surface"
                                >
                                  <span className="mt-0.5 text-gold-deep">
                                    <ServiceIcon
                                      name={svc.iconName}
                                      className="h-3.5 w-3.5"
                                    />
                                  </span>
                                  <span className="leading-snug group-hover:text-bronze-deep">
                                    {svc.title}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/projects"
            className={navLinkClass(pathname === "/projects")}
          >
            Projects
          </Link>
          <Link
            href="/empowerment"
            className={navLinkClass(pathname === "/empowerment")}
          >
            Empowerment
          </Link>
          <Link
            href="/contact"
            className={navLinkClass(pathname === "/contact")}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop Pill CTA + Clean Mobile Toggle */}
        <div className="flex items-center">
          <div className="hidden lg:block">
            <ModernButton href="/contact" variant="gold" size="sm">
              Contact Us
            </ModernButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-lg border border-hairline bg-surface text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Clean Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="relative z-50 border-t border-hairline bg-canvas shadow-lg lg:hidden"
        >
          <nav
            className="container-site max-h-[80vh] space-y-1 overflow-y-auto py-5"
            aria-label="Mobile Navigation"
          >
            <Link
              href="/"
              onClick={closeMobileMenu}
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={closeMobileMenu}
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface"
            >
              About
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="flex w-full cursor-pointer touch-manipulation items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="mt-1 ml-3 space-y-1 border-l-2 border-gold pl-3">
                  <Link
                    href="/services"
                    onClick={closeMobileMenu}
                    className="block rounded-lg px-2.5 py-1.5 text-xs font-semibold text-bronze-deep hover:bg-surface"
                  >
                    All Services
                  </Link>
                  {SERVICES.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      onClick={closeMobileMenu}
                      className="block rounded-lg px-2.5 py-1.5 text-xs text-slate-body hover:bg-surface hover:text-ink"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/projects"
              onClick={closeMobileMenu}
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface"
            >
              Projects
            </Link>
            <Link
              href="/empowerment"
              onClick={closeMobileMenu}
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface"
            >
              Empowerment
            </Link>
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface"
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
