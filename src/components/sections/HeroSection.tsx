import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ModernButton } from "@/components/ui/ModernButton";

export function HeroSection() {
  return (
    <section className="bg-canvas pt-5 pb-12 lg:pt-6 lg:pb-16">
      <div className="container-site">
        <div className="grid min-h-[540px] gap-5 lg:min-h-[600px] lg:grid-cols-12">
          {/* Left Bento: Sunlit Architectural Photograph */}
          <div className="relative min-h-[340px] overflow-hidden rounded-[28px] bg-surface-alt lg:col-span-6 lg:min-h-full">
            <Image
              src="/images/hero-infrastructure.jpg"
              alt="Modern civil infrastructure and road construction in Nigeria"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </div>

          {/* Right Bento: Warm Alabaster Editorial Card */}
          <div className="flex flex-col justify-between rounded-[28px] border border-hairline/70 bg-surface p-8 sm:p-11 lg:col-span-6 lg:p-14">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
                A new standard of lasting infrastructure.
              </h1>

              <p className="max-w-md text-base leading-relaxed text-slate-body sm:text-lg">
                Delivering roads, buildings, erosion control, medical supply,
                consultancy, and community empowerment across Nigeria.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <ModernButton href="/services" variant="light">
                  View All Services
                </ModernButton>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-bronze-deep"
                >
                  About Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Bottom Row: Clean Metric + Understated Link */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-7">
              <div className="flex items-center gap-3.5">
                <span className="h-9 w-1 bg-gold" aria-hidden="true" />
                <span className="tabular-nums text-4xl font-bold tracking-tight text-ink">
                  10+
                </span>
                <div className="text-xs font-medium leading-tight text-slate-body">
                  <span className="block font-semibold text-ink">Years of</span>
                  <span>Standing</span>
                </div>
              </div>

              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-bronze-deep"
              >
                Explore Our Capabilities
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
