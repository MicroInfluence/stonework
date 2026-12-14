import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ModernButton } from "@/components/ui/ModernButton";
import { COMPANY } from "@/config/company";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for the official digital portal of ${COMPANY.legalName} (${COMPANY.rcNumber}).`,
  alternates: { canonical: "/terms-of-use" },
};

export default function TermsOfUsePage() {
  return (
    <div className="bg-canvas pb-16 lg:pb-24">
      <PageHeader
        eyebrow="Legal & Governance"
        title="Terms of Use"
        subtitle={`${COMPANY.legalName} (${COMPANY.rcNumber}) • Incorporated ${COMPANY.incorporatedDate}`}
      />

      <section className="py-8">
        <div className="container-site">
          <div className="max-w-3xl rounded-[28px] border border-hairline/80 bg-surface p-8 sm:p-12">
            <div className="space-y-4 text-sm leading-relaxed text-slate-body sm:text-base">
              <p>
                This website is the official digital portal of {COMPANY.legalName}.
                Content published here describes our corporate profile, services, and
                community initiatives for informational and inquiry purposes and does not
                constitute a binding contract until formal written agreements or purchase
                orders are executed by authorized representatives.
              </p>
              <p>
                All company names, logos, and corporate documentation displayed on this
                portal belong to {COMPANY.legalName}. For official verification of
                projects, services, or empowerment announcements, please confirm directly
                through our head office at {COMPANY.address} or via{" "}
                {COMPANY.primaryEmail} and {COMPANY.phones[0].display}.
              </p>
            </div>

            <div className="mt-8 border-t border-hairline pt-6">
              <ModernButton href="/" variant="light" size="sm">
                Back to Home
              </ModernButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
