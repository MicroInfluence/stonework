import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { PageCtaBand } from "@/components/sections/PageCtaBand";
import { ModernButton } from "@/components/ui/ModernButton";

export default function HomePage() {
  const panoramicPillars = [
    {
      title: "Civil Engineering",
      items: ["Construction of Roads", "Construction of Buildings", "Erosion Control"],
    },
    {
      title: "Supply & Contracting",
      items: ["Supply of Medical Equipment", "General Contracts"],
    },
    {
      title: "Advisory & Impact",
      items: ["Consultancy", "Empowerment Programs"],
    },
  ];

  const processSteps = [
    {
      number: "01",
      title: "Assessment & Scope",
      description:
        "Clear site, technical, or community needs alignment before mobilization.",
    },
    {
      number: "02",
      title: "Disciplined Execution",
      description:
        "Quality-controlled civil works, certified sourcing, or structured training delivery.",
    },
    {
      number: "03",
      title: "Lasting Handover",
      description:
        "Documented commissioning, accountability, and sustainable long-term impact.",
    },
  ];

  return (
    <>
      <HeroSection />

      {/* Sculptural 3-Card Bento Trio */}
      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-site">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">
                Who We Are
              </p>
              <h2 className="max-w-xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Built for enduring projects and thriving communities.
              </h2>
            </div>
            <Link
              href="/about"
              className="text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4 hover:text-bronze-deep"
            >
              Read Our Story
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {/* Card 01: Obsidian */}
            <Link
              href="/services"
              className="group relative flex min-h-[340px] flex-col justify-between rounded-[28px] bg-obsidian p-8 text-white transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="tabular-nums text-xs font-semibold text-gray-400">
                01.
              </span>
              <div className="mt-auto pr-12">
                <h3 className="text-2xl font-bold text-white">What We Do</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-300">
                  Seven integrated service lines spanning civil construction,
                  healthcare supply, advisory, and general contracting.
                </p>
              </div>
              <span
                className="absolute right-6 bottom-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold text-obsidian transition-transform duration-200 group-hover:scale-105"
                aria-hidden="true"
              >
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </Link>

            {/* Card 02: Radiant Gold */}
            <Link
              href="/projects"
              className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] bg-gold p-8 text-obsidian transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="space-y-3">
                <span className="tabular-nums text-xs font-semibold text-obsidian/70">
                  02.
                </span>
                <h3 className="text-2xl font-bold text-obsidian">Our Impact</h3>
                <p className="text-sm leading-relaxed text-obsidian/85">
                  Prepared for public projects, private developments, and clinical
                  equipment delivery nationwide.
                </p>
              </div>

              <div className="relative mt-6 h-28 w-full overflow-hidden rounded-2xl bg-obsidian/10">
                <Image
                  src="/images/services/building-construction.jpg"
                  alt="Commercial and institutional building construction"
                  fill
                  sizes="(max-width: 768px) 100vw, 30vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <span
                className="absolute right-6 bottom-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-obsidian text-gold shadow-md transition-transform duration-200 group-hover:scale-105"
                aria-hidden="true"
              >
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </Link>

            {/* Card 03: Editorial Photo Card */}
            <Link
              href="/empowerment"
              className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] bg-obsidian p-8 text-white transition-transform duration-300 hover:-translate-y-1"
            >
              <Image
                src="/images/services/empowerment-programs.jpg"
                alt="Community empowerment and vocational workshop"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/40 to-obsidian/20"
                aria-hidden="true"
              />

              <span className="relative z-10 tabular-nums text-xs font-semibold text-gray-200">
                03.
              </span>
              <div className="relative z-10 mt-auto pr-12">
                <h3 className="text-2xl font-bold text-white">
                  Empowerment &amp; Values
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-200">
                  Inclusive vocational training, women &amp; youth support, and
                  grassroots partnerships open to all.
                </p>
              </div>
              <span
                className="absolute right-6 bottom-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold text-obsidian transition-transform duration-200 group-hover:scale-105"
                aria-hidden="true"
              >
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Panoramic Services Teaser */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="container-site">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">
                Our Services
              </p>
              <h2 className="max-w-xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Tailored Solutions Across Three Pillars
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <p className="max-w-sm text-sm leading-relaxed text-slate-body lg:text-right">
                Structured for public institutions, commercial builds, and community
                upliftment.
              </p>
              <ModernButton href="/services" variant="gold">
                View All 7 Services
              </ModernButton>
            </div>
          </div>

          <div className="relative mt-10 overflow-hidden rounded-[28px] bg-obsidian text-white shadow-lg">
            <Image
              src="/images/services/road-construction.jpg"
              alt="Road construction and engineering works"
              fill
              sizes="100vw"
              className="object-cover opacity-55"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/45 to-obsidian/35"
              aria-hidden="true"
            />

            <div className="relative z-10 grid min-h-[380px] grid-cols-1 items-end divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
              {panoramicPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex h-full flex-col justify-end bg-obsidian/55 p-7 backdrop-blur-xs transition-colors hover:bg-obsidian/75 sm:p-8"
                >
                  <h3 className="text-xl font-bold text-white">{pillar.title}</h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-gray-200">
                    {pillar.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Link
                    href="/services"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold hover:underline"
                  >
                    Explore Pillar
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clean 3-Step Work Process */}
      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-site">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">
              How We Deliver
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              Work Process
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-hairline/80 bg-surface p-8 transition-all hover:border-gold hover:shadow-md"
              >
                <p className="tabular-nums text-3xl font-bold text-gold-deep">
                  {step.number}
                </p>
                <h3 className="mt-4 text-xl font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-body">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rounded Modern Closing CTA Card */}
      <PageCtaBand />
    </>
  );
}
