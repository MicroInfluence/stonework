import Link from "next/link";
import { StoneworksBrandLockup } from "@/components/brand/StoneworksLogo";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
import { COMPANY } from "@/config/company";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects" },
    { href: "/empowerment", label: "Empowerment" },
    { href: "/contact", label: "Contact" },
  ];

  const legalLinks = [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-of-use", label: "Terms of Use" },
  ];

  return (
    <footer className="bg-canvas text-white">
      {/* Slanted top edge sloping DOWN from left to right (opposite of reference) */}
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-14 lg:h-16"
        aria-hidden="true"
      >
        <polygon points="0,0 1440,72 0,72" fill="#1c1e24" />
        <line
          x1="0"
          y1="0"
          x2="1440"
          y2="72"
          stroke="#F2B91C"
          strokeWidth="3"
        />
      </svg>

      <div className="relative overflow-hidden bg-obsidian pt-10 pb-14 lg:pt-12 lg:pb-16">
        {/* Subtle diagonal geometric background facets */}
        <svg
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <polygon
            points="720,0 1440,0 1440,360 980,360"
            fill="#FFFFFF"
            fillOpacity="0.025"
          />
          <polygon
            points="1080,0 1440,180 1440,360 880,360"
            fill="#F2B91C"
            fillOpacity="0.03"
          />
        </svg>

        <div className="container-site relative z-10 grid gap-10 md:grid-cols-12 md:items-start">
          {/* Left Column: Brand + Copyright */}
          <div className="space-y-5 md:col-span-5">
            <Link
              href="/"
              aria-label={`${COMPANY.legalName} Home`}
              className="inline-block"
            >
              <StoneworksBrandLockup variant="dark" showRc={false} compact />
            </Link>
            <div className="space-y-1 text-sm text-gray-300">
              <p>&copy; {currentYear} {COMPANY.legalName}.</p>
              <p className="text-gray-400">All rights reserved.</p>
            </div>
          </div>

          {/* Center Column: Clean Underlined Vertical Navigation */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-col items-start space-y-2.5 text-sm md:col-span-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-200 underline decoration-white/40 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Column: Legal Links + Bottom-Right Scroll-to-Top Button */}
          <div className="flex flex-col justify-between gap-8 md:col-span-3 md:items-end">
            <div className="flex flex-col items-start space-y-2.5 text-sm md:items-end">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-200 underline decoration-white/40 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="self-end">
              <ScrollToTopButton />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
