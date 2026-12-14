import { ModernButton } from "@/components/ui/ModernButton";

interface PageCtaBandProps {
  title?: string;
  subtitle?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function PageCtaBand({
  title = "Ready to start a project or partnership?",
  subtitle = "Reach out to our team to discuss your project, service needs, or empowerment inquiry.",
  primaryHref = "/contact",
  primaryLabel = "Contact Us",
  secondaryHref = "/about",
  secondaryLabel = "About Us",
}: PageCtaBandProps) {
  return (
    <section className="bg-canvas py-10 pb-16 lg:py-12 lg:pb-24">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-[32px] bg-obsidian p-10 text-white sm:p-14 lg:p-16">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-3">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="text-base text-gray-300">{subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <ModernButton href={primaryHref} variant="gold">
                {primaryLabel}
              </ModernButton>
              {secondaryHref && secondaryLabel && (
                <ModernButton href={secondaryHref} variant="ghost">
                  {secondaryLabel}
                </ModernButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
