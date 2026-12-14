import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageCtaBand } from "@/components/sections/PageCtaBand";
import { ProjectsCredentialsSection } from "@/components/sections/ProjectsCredentialsSection";
import { COMPANY } from "@/config/company";

export const metadata: Metadata = {
  title: "Projects & Capabilities",
  description: `Representative infrastructure, medical supply, and social impact capabilities of ${COMPANY.legalName}.`,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: `Projects & Capabilities | ${COMPANY.legalName}`,
    description: `Representative infrastructure, medical supply, and social impact capabilities of ${COMPANY.legalName}.`,
    url: "/projects",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630 }],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Capabilities"
        title="Projects & Capabilities"
        subtitle="Prepared for public, private, healthcare, and community execution nationwide."
        image="/images/services/building-construction.jpg"
        imageAlt="Modern commercial and institutional building construction works"
      />
      <ProjectsCredentialsSection />
      <PageCtaBand
        title="Planning an infrastructure or supply engagement?"
        subtitle="Reach out to discuss your upcoming project or partnership."
        primaryHref="/contact"
        primaryLabel="Contact Us"
        secondaryHref="/about"
        secondaryLabel="Corporate Governance"
      />
    </>
  );
}
