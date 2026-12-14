import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { AboutGovernanceSection } from "@/components/sections/AboutGovernanceSection";
import { PageCtaBand } from "@/components/sections/PageCtaBand";
import { COMPANY } from "@/config/company";

export const metadata: Metadata = {
  title: "About Us & Corporate Governance",
  description: `Learn about ${COMPANY.legalName} (${COMPANY.rcNumber}), incorporated ${COMPANY.incorporatedDate} in Nigeria, our Board of Directors, and our head office in Kado District, FCT - Abuja.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About Us & Corporate Governance | ${COMPANY.legalName}`,
    description: `Learn about ${COMPANY.legalName} (${COMPANY.rcNumber}), incorporated ${COMPANY.incorporatedDate} in Nigeria, and our Board of Directors in Kado District, Abuja.`,
    url: "/about",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Company"
        title="About Us & Corporate Governance"
        subtitle={`Corporate profile, leadership, and governance of ${COMPANY.legalName}.`}
        image="/images/services/consultancy.jpg"
        imageAlt="Stoneworks House Investment Limited corporate and engineering leadership"
      />
      <AboutGovernanceSection />
      <PageCtaBand
        title="Explore our capabilities or start a conversation."
        subtitle="Review our seven core services or connect directly with our team."
        primaryHref="/contact"
        primaryLabel="Contact Us"
        secondaryHref="/services"
        secondaryLabel="Our Services"
      />
    </>
  );
}
