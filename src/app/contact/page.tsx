import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { COMPANY } from "@/config/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${COMPANY.legalName} (${COMPANY.rcNumber}) online or at ${COMPANY.address}.`,
};

export default function ContactPage() {
  return <ContactSection />;
}
