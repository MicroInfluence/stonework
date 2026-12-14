import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { COMPANY } from "@/config/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${COMPANY.legalName} (${COMPANY.rcNumber}) online or at ${COMPANY.address}.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact Us | ${COMPANY.legalName}`,
    description: `Contact ${COMPANY.legalName} (${COMPANY.rcNumber}) online or at ${COMPANY.address}.`,
    url: "/contact",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  return <ContactSection />;
}
