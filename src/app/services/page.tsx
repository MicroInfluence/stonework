import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageCtaBand } from "@/components/sections/PageCtaBand";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { COMPANY } from "@/config/company";

export const metadata: Metadata = {
  title: "Our Services",
  description: `Explore all 7 core services of ${COMPANY.legalName}: Roads, Buildings, Erosion Control, Medical Equipment Supply, General Contracts, Consultancy, and Empowerment Programs.`,
  alternates: { canonical: "/services" },
  openGraph: {
    title: `Our Services | ${COMPANY.legalName}`,
    description: `Explore all 7 core services of ${COMPANY.legalName}: Roads, Buildings, Erosion Control, Medical Equipment Supply, General Contracts, Consultancy, and Empowerment Programs.`,
    url: "/services",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630 }],
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Our Core Services"
        subtitle="Seven specialized disciplines spanning civil engineering, healthcare supply, advisory, and community impact."
        image="/images/services/road-construction.jpg"
        imageAlt="Modern road paving and civil engineering works"
      />
      <ServicesShowcase />
      <PageCtaBand
        title="Have a project or question in mind?"
        subtitle="Reach out to our team to discuss your needs directly."
        primaryHref="/contact"
        primaryLabel="Contact Us"
        secondaryHref="/projects"
        secondaryLabel="View Capabilities"
      />
    </>
  );
}
