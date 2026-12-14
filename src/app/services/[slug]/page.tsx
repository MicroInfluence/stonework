import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { PageCtaBand } from "@/components/sections/PageCtaBand";
import { ModernButton } from "@/components/ui/ModernButton";
import { COMPANY } from "@/config/company";
import { getServiceBySlug, SERVICES } from "@/data/services";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: `${service.title} by ${COMPANY.legalName} in Nigeria. ${service.shortDescription}`,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | ${COMPANY.legalName}`,
      description: `${service.title} by ${COMPANY.legalName} in Nigeria. ${service.shortDescription}`,
      url: `/services/${service.slug}`,
      images: [{ url: service.image, width: 960, height: 640, alt: service.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | ${COMPANY.legalName}`,
      description: service.shortDescription,
      images: [service.image],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(
    0,
    3
  );

  return (
    <div className="bg-canvas">
      {/* Split Bento Service Hero */}
      <section className="bg-canvas pt-5 pb-12 lg:pt-6 lg:pb-16">
        <div className="container-site">
          <div className="grid min-h-[460px] gap-5 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-[28px] border border-hairline/70 bg-surface p-8 sm:p-11 lg:col-span-7 lg:p-14">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-bronze-deep hover:underline"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    All Services
                  </Link>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">
                    {service.pillarLabel}
                  </span>
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                  {service.title}
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-slate-body sm:text-lg">
                  {service.fullOverview}
                </p>

                <p className="text-xs font-medium text-slate-muted">
                  <span className="font-semibold text-ink">Who We Serve:</span>{" "}
                  {service.whoWeServe.join(" · ")}
                </p>
              </div>

              <div className="mt-8 border-t border-hairline pt-6">
                <ModernButton
                  href={`/contact?service=${service.inquiryValue}`}
                  variant="gold"
                >
                  Contact Us
                </ModernButton>
              </div>
            </div>

            <div className="relative min-h-[300px] overflow-hidden rounded-[28px] bg-surface-alt lg:col-span-5 lg:min-h-full">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Delivery Process Bento */}
      <section className="py-10 lg:py-14">
        <div className="container-site grid gap-6 lg:grid-cols-12">
          <div className="rounded-[28px] border border-hairline/70 bg-surface p-8 sm:p-10 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">
              Scope &amp; Deliverables
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink">What We Deliver</h2>
            <ul className="mt-6 space-y-3.5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-hairline bg-canvas p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
                  <span className="text-sm font-medium text-ink">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[28px] border border-hairline/70 bg-surface p-8 sm:p-10 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">
              How We Work
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink">Execution Process</h2>
            <div className="mt-6 space-y-4">
              {service.processSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="flex items-start gap-4 rounded-2xl border border-hairline bg-canvas p-5"
                >
                  <span className="tabular-nums text-xl font-bold text-gold-deep">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-ink">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-body">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-10 lg:py-14">
        <div className="container-site">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              Explore Other Services
            </h2>
            <Link
              href="/services"
              className="text-xs font-semibold text-bronze-deep underline decoration-gold underline-offset-4 hover:text-ink"
            >
              View All 7
            </Link>
          </div>
          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group relative flex flex-col justify-between rounded-[28px] border border-hairline/80 bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-md"
              >
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gold-tint text-gold-deep">
                    <ServiceIcon name={rel.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="pr-10 text-lg font-bold text-ink">{rel.title}</h3>
                  <p className="mt-2 pr-8 text-xs leading-relaxed text-slate-body">
                    {rel.shortDescription}
                  </p>
                </div>
                <span
                  className="mt-6 inline-flex h-10 w-10 items-center justify-center self-end rounded-full bg-obsidian text-gold transition-transform duration-200 group-hover:scale-105"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCtaBand
        title={`Ready to discuss ${service.title}?`}
        subtitle="Share your requirements and our team will respond promptly."
        primaryHref={`/contact?service=${service.inquiryValue}`}
        primaryLabel="Contact Us"
        secondaryHref="/services"
        secondaryLabel="All Services"
      />
    </div>
  );
}
