import {
  Building2,
  Compass,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Target,
  UserCheck,
} from "lucide-react";
import { COMPANY } from "@/config/company";

export function AboutGovernanceSection() {
  const coreValues = [
    {
      number: "01",
      title: "Integrity",
      description:
        "Transparent pricing, honest communication, and documented accountability across every engagement and partnership.",
    },
    {
      number: "02",
      title: "Quality Execution",
      description:
        "Engineering discipline, verified material specifications, and workmanship built to stand the test of time.",
    },
    {
      number: "03",
      title: "Accessibility",
      description:
        "Welcoming government buyers, private businesses, NGOs, and everyday community members with equal respect.",
    },
    {
      number: "04",
      title: "Accountability",
      description:
        "Clear milestones, safety compliance, and responsive oversight from project initiation to handover.",
    },
    {
      number: "05",
      title: "Sustainable Impact",
      description:
        "Protecting land through erosion control and expanding livelihoods through practical empowerment initiatives.",
    },
  ];

  const partnerReasons = [
    {
      icon: ShieldCheck,
      title: "Registered Standing Since 2013",
      detail: `Incorporated March 14, 2013 under Nigerian corporate law (${COMPANY.rcNumber}), bringing over a decade of continuity.`,
    },
    {
      icon: Building2,
      title: "7 Capabilities Under One Roof",
      detail:
        "Seamless coordination across civil construction, medical equipment supply, general contracts, consultancy, and empowerment.",
    },
    {
      icon: MapPin,
      title: "Strategic FCT - Abuja Head Office",
      detail:
        "Central operational desk at Suite 403 Ammah Plaza, Ahmadu Bello Way, Kado District for fast nationwide coordination.",
    },
    {
      icon: HeartHandshake,
      title: "Institutional & Grassroots Reach",
      detail:
        "Structured for federal/state compliance while remaining open and approachable to local communities.",
    },
  ];

  return (
    <section className="bg-canvas py-10 lg:py-14">
      <div className="container-site space-y-12 lg:space-y-16">
        {/* Band 1: Story Bento + Contrast Gold Mission & Obsidian Vision */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-[28px] border border-hairline/70 bg-surface p-8 sm:p-11 lg:col-span-7">
            <div className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">
                Corporate Heritage
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                Over a Decade of Trusted Nigerian Enterprise &amp; Nation-Building
              </h2>
              <p className="text-base leading-relaxed text-slate-body">
                Incorporated on{" "}
                <strong className="text-ink">{COMPANY.incorporatedDate}</strong> (
                <span className="tabular-nums font-semibold text-ink">
                  {COMPANY.rcNumber}
                </span>
                ) and headquartered at{" "}
                <strong className="text-ink">{COMPANY.address}</strong>,{" "}
                {COMPANY.legalName} bridges critical infrastructure, healthcare supply,
                and socio-economic empowerment gaps across Nigeria.
              </p>
              <p className="text-base leading-relaxed text-slate-body">
                As our primary official portal, this site enables institutional buyers,
                private partners, NGOs, and everyday community members to verify our
                standing, explore our seven core services, and connect directly with our
                Abuja team.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
              <div className="flex items-center gap-3.5">
                <span className="h-9 w-1 bg-gold" aria-hidden="true" />
                <span className="tabular-nums text-3xl font-bold tracking-tight text-ink">
                  10+
                </span>
                <div className="text-xs leading-tight text-slate-body">
                  <span className="block font-semibold text-ink">Years of</span>
                  <span>Corporate Standing</span>
                </div>
              </div>

              <p className="tabular-nums text-xs font-semibold text-ink">
                {COMPANY.rcNumber} &bull; Est. {COMPANY.incorporatedYear} &bull;{" "}
                {COMPANY.boardNationality} Governance
              </p>
            </div>
          </div>

          {/* Right: Contrast Mission & Vision Bento */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex-1 rounded-[28px] bg-gold p-8 text-obsidian">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-obsidian text-gold">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-obsidian">Our Mission</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-obsidian/85">
                To execute dependable infrastructure, healthcare supply, and advisory
                solutions with integrity while empowering individuals and communities to
                thrive.
              </p>
            </div>

            <div className="flex-1 rounded-[28px] bg-obsidian p-8 text-white">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold text-obsidian">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">Our Vision</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-gray-300">
                To stand as a benchmark Nigerian enterprise admired equally by public
                institutions, private partners, and grassroots communities for lasting
                quality and human warmth.
              </p>
            </div>
          </div>
        </div>

        {/* Band 2: Board of Directors */}
        <div className="rounded-[28px] border border-hairline/70 bg-surface p-8 sm:p-11">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">
                Corporate Leadership
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Board of Directors
              </h2>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-bronze-deep">
              {COMPANY.boardNationality} Governance
            </p>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-body">
            Guided by an indigenous Nigerian Board committed to sound corporate
            stewardship, transparent project execution, and long-term community impact.
          </p>

          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            {COMPANY.directors.map((director, idx) => (
              <div
                key={director}
                className="flex flex-col justify-between rounded-3xl border border-hairline bg-canvas p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gold-tint text-gold-deep">
                    <UserCheck className="h-5 w-5" />
                  </span>
                  <span className="tabular-nums text-xs font-semibold text-slate-muted">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-6">
                  <p className="text-lg font-bold text-ink">{director}</p>
                  <p className="mt-0.5 text-xs font-medium text-bronze-deep">
                    Director
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Band 3: 5 Core Values */}
        <div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">
              Principles
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Core Values Guiding Every Engagement
            </h2>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="rounded-3xl border border-hairline/80 bg-surface p-7 transition-all hover:border-gold hover:shadow-md"
              >
                <p className="tabular-nums text-2xl font-bold text-gold-deep">
                  {value.number}
                </p>
                <h3 className="mt-3 text-lg font-bold text-ink">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-body">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Band 4: Why Partner With Us */}
        <div className="rounded-[28px] border border-hairline/70 bg-surface p-8 sm:p-11">
          <div className="mb-7 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">
              Why Partner With Us
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Built for Institutional Confidence &amp; Community Accessibility
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {partnerReasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <div
                  key={reason.title}
                  className="rounded-3xl border border-hairline bg-canvas p-6"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-bronze-tint text-bronze-deep">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-ink">{reason.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-body">
                    {reason.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
