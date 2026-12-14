import { Suspense } from "react";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { COMPANY } from "@/config/company";

export function ContactSection() {
  return (
    <section className="bg-canvas py-12 lg:py-20">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Minimalist Inquiry Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="py-8 text-sm text-slate-muted">
                  Loading contact form...
                </div>
              }
            >
              <InquiryForm />
            </Suspense>
          </div>

          {/* Right: Clean Text Contact Sidebar */}
          <aside className="space-y-6 lg:col-span-4 lg:col-start-9 lg:pt-14">
            <h2 className="text-2xl font-bold text-ink">Contact</h2>

            <div className="space-y-1 text-sm leading-relaxed text-slate-body">
              <p className="text-base font-bold text-ink">{COMPANY.legalName}</p>
              <p>Suite 403 Ammah Plaza, Plot 308 Cadastral Zone</p>
              <p>Ahmadu Bello Way, Kado District</p>
              <p>FCT - Abuja, Nigeria</p>
            </div>

            <div className="space-y-1.5 border-t border-hairline pt-4 text-sm text-slate-body">
              <p className="text-xs font-semibold uppercase tracking-wider text-bronze-deep">
                Telephone
              </p>
              {COMPANY.phones.map((phone) => (
                <p key={phone.display} className="tabular-nums">
                  <a
                    href={phone.telHref}
                    className="font-medium text-ink hover:text-bronze-deep hover:underline"
                  >
                    {phone.display}
                  </a>{" "}
                  <span className="text-xs text-slate-muted">
                    ({phone.international})
                  </span>
                </p>
              ))}
            </div>

            <div className="space-y-1.5 border-t border-hairline pt-4 text-sm text-slate-body">
              <p className="text-xs font-semibold uppercase tracking-wider text-bronze-deep">
                Email
              </p>
              {COMPANY.emails.map((email) => (
                <p key={email}>
                  <a
                    href={`mailto:${email}`}
                    className="font-medium text-ink hover:text-bronze-deep hover:underline"
                  >
                    {email}
                  </a>
                </p>
              ))}
            </div>

            <div className="border-t border-hairline pt-4">
              <a
                href={COMPANY.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-bronze-deep underline decoration-gold underline-offset-4 hover:text-ink"
              >
                Open in Google Maps
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
