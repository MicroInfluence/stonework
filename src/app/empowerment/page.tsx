import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { EmpowermentHubSection } from "@/components/sections/EmpowermentHubSection";
import { PageCtaBand } from "@/components/sections/PageCtaBand";
import { COMPANY } from "@/config/company";

export const metadata: Metadata = {
  title: "Empowerment & Community Hub",
  description: `Community empowerment, vocational skills training, women & youth entrepreneurship, and NGO partnerships by ${COMPANY.legalName}.`,
  alternates: { canonical: "/empowerment" },
  openGraph: {
    title: `Empowerment & Community Hub | ${COMPANY.legalName}`,
    description: `Community empowerment, vocational skills training, women & youth entrepreneurship, and NGO partnerships by ${COMPANY.legalName}.`,
    url: "/empowerment",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630 }],
  },
};

export default function EmpowermentPage() {
  return (
    <>
      <PageHeader
        eyebrow="Community"
        title="Empowerment & Community Hub"
        subtitle="Welcoming youth, women, cooperatives, and NGO partners to participate in practical skills and upliftment initiatives."
        image="/images/services/empowerment-programs.jpg"
        imageAlt="Community vocational and entrepreneurship training workshop"
      />
      <EmpowermentHubSection />
      <PageCtaBand
        title="Want to join a cohort or co-host a program?"
        subtitle="Reach out to our team to share your location, interest, or community partnership."
        primaryHref="/contact?service=empowerment-programs"
        primaryLabel="Contact Us"
        secondaryHref="/services/empowerment-programs"
        secondaryLabel="Program Scope"
      />
    </>
  );
}
