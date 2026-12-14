"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { ModernButton } from "@/components/ui/ModernButton";
import { PillarId, SERVICE_PILLARS, SERVICES } from "@/data/services";

type FilterValue = "all" | PillarId;

export function ServicesShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const filterTabs: { id: FilterValue; label: string; count: number }[] = [
    { id: "all", label: "All Services", count: SERVICES.length },
    ...SERVICE_PILLARS.map((pillar) => ({
      id: pillar.id,
      label: pillar.shortLabel,
      count: SERVICES.filter((s) => s.pillarId === pillar.id).length,
    })),
  ];

  const visibleServices =
    activeFilter === "all"
      ? SERVICES
      : SERVICES.filter((service) => service.pillarId === activeFilter);

  return (
    <section className="bg-canvas py-10 lg:py-14">
      <div className="container-site">
        <div className="flex flex-col gap-6 border-b border-hairline pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Browse by Pillar
            </h2>
            <p className="text-sm leading-relaxed text-slate-body">
              Filter our seven core capabilities or select a service to inspect full
              deliverables and reach out to our team.
            </p>
          </div>

          {/* Clean Flat Underline Filter Tabs */}
          <div
            className="flex flex-wrap gap-6"
            role="tablist"
            aria-label="Filter services by pillar"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`border-b-2 pb-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "border-gold text-ink"
                      : "border-transparent text-slate-muted hover:text-ink"
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => (
            <article
              key={service.slug}
              className="group flex flex-col overflow-hidden rounded-[28px] border border-hairline/80 bg-surface shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze-deep">
                  {service.pillarLabel}
                </p>

                <div className="mt-2.5 flex items-start gap-3">
                  <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gold-tint text-gold-deep">
                    <ServiceIcon name={service.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-ink">{service.title}</h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-body">
                  {service.shortDescription}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-hairline pt-4">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-slate-body"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze-deep" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-xs text-slate-muted">
                  <span className="font-semibold text-ink">For:</span>{" "}
                  {service.whoWeServe.join(" · ")}
                </p>

                <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                  <ModernButton
                    href={`/contact?service=${service.inquiryValue}`}
                    variant="dark"
                    size="sm"
                  >
                    Contact Us
                  </ModernButton>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-bronze-deep"
                  >
                    Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
