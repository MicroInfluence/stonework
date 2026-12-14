import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ModernButton } from "@/components/ui/ModernButton";
import { COMPANY } from "@/config/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${COMPANY.legalName} (${COMPANY.rcNumber}).`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-canvas pb-16 lg:pb-24">
      <PageHeader
        eyebrow="Legal & Governance"
        title="Privacy Policy"
        subtitle={`${COMPANY.legalName} (${COMPANY.rcNumber}) • ${COMPANY.address}`}
      />

      <section className="py-8">
        <div className="container-site">
          <div className="max-w-3xl rounded-[28px] border border-hairline/80 bg-surface p-8 sm:p-12">
            <div className="space-y-4 text-sm leading-relaxed text-slate-body sm:text-base">
              <p>
                {COMPANY.legalName} respects your privacy. Information submitted through
                our official contact form—including your name, organization, phone
                number, email address, location, and project or empowerment details—is
                used solely to respond to your message or coordinate empowerment program
                updates.
              </p>
              <p>
                We do not sell, rent, or distribute visitor contact details to
                third-party marketers. Technical rate-limiting identifiers are stored
                solely in hashed form to protect our contact portal from automated abuse.
              </p>
              <p>
                To update or request removal of your inquiry details, contact our Abuja
                desk at{" "}
                <a
                  href={`mailto:${COMPANY.primaryEmail}`}
                  className="font-semibold text-bronze-deep underline"
                >
                  {COMPANY.primaryEmail}
                </a>{" "}
                or call{" "}
                <a
                  href={COMPANY.phones[0].telHref}
                  className="font-semibold text-ink underline"
                >
                  {COMPANY.phones[0].display}
                </a>
                .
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
