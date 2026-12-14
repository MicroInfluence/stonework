import Image from "next/image";
import { Sparkles, Users, Wrench } from "lucide-react";
import { ModernButton } from "@/components/ui/ModernButton";

export function EmpowermentHubSection() {
  return (
    <section className="bg-canvas py-10 lg:py-14">
      <div className="container-site space-y-12">
        {/* Contrast Bento Trio matching Homepage */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* Card 01: Obsidian */}
          <div className="flex flex-col justify-between rounded-[28px] bg-obsidian p-8 text-white">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold text-obsidian">
                <Wrench className="h-5 w-5" />
              </span>
              <span className="tabular-nums text-xs font-semibold text-gray-400">
                01.
              </span>
            </div>
            <div className="mt-8">
              <h2 className="text-xl font-bold text-white">
                Vocational &amp; Practical Skills
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-gray-300">
                Hands-on workshops equipping youth and artisans with employable trades,
                technical confidence, and starter toolkits.
              </p>
            </div>
          </div>

          {/* Card 02: Radiant Gold */}
          <div className="flex flex-col justify-between rounded-[28px] bg-gold p-8 text-obsidian">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-obsidian text-gold">
                <Users className="h-5 w-5" />
              </span>
              <span className="tabular-nums text-xs font-semibold text-obsidian/70">
                02.
              </span>
            </div>
            <div className="mt-8">
              <h2 className="text-xl font-bold text-obsidian">
                Women &amp; Micro-Enterprise Support
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-obsidian/85">
                Accessible entrepreneurship coaching, cooperative strengthening, and
                practical small-business readiness for household growth.
              </p>
            </div>
          </div>

          {/* Card 03: Warm Alabaster */}
          <div className="flex flex-col justify-between rounded-[28px] border border-hairline/80 bg-surface p-8 text-ink">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold-tint text-gold-deep">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="tabular-nums text-xs font-semibold text-slate-muted">
                03.
              </span>
            </div>
            <div className="mt-8">
              <h2 className="text-xl font-bold text-ink">
                NGO &amp; Development Partnerships
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-body">
                Co-implementing grassroots upliftment and community capacity initiatives
                across Nigerian wards with clear accountability.
              </p>
            </div>
          </div>
        </div>

        {/* Split Bento Welcome Card + Workshop Photo */}
        <div className="grid min-h-[380px] gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-[28px] border border-hairline/70 bg-surface p-8 sm:p-11 lg:col-span-7">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">
                Inclusive Participation
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Opening Doors for Youth, Women, Cooperatives &amp; Everyday Citizens
              </h2>
              <p className="text-base leading-relaxed text-slate-body">
                Stoneworks House Investment Limited believes strong infrastructure goes
                hand in hand with strong communities. Whether you are an everyday citizen
                hoping to join an upcoming vocational cohort, a community leader, or an
                NGO seeking an execution partner, our doors are open.
              </p>
            </div>

            <div className="mt-8 border-t border-hairline pt-6">
              <ModernButton
                href="/contact?service=empowerment-programs"
                variant="dark"
              >
                Contact Us
              </ModernButton>
            </div>
          </div>

          <div className="relative min-h-[280px] overflow-hidden rounded-[28px] bg-surface-alt lg:col-span-5 lg:min-h-full">
            <Image
              src="/images/services/empowerment-programs.jpg"
              alt="Stoneworks House community vocational and entrepreneurship empowerment session"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
