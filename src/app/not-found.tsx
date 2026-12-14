import { ModernButton } from "@/components/ui/ModernButton";
import { COMPANY } from "@/config/company";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-canvas py-16">
      <div className="container-site max-w-xl">
        <div className="space-y-5 rounded-[28px] border border-hairline/80 bg-surface p-10 text-center sm:p-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze-deep">
            Error 404
          </p>
          <h1 className="text-3xl font-bold text-ink sm:text-4xl">Page Not Found</h1>
          <p className="text-sm leading-relaxed text-slate-body sm:text-base">
            The page you requested could not be found on the official portal of{" "}
            {COMPANY.legalName}.
          </p>
          <div className="pt-2">
            <ModernButton href="/" variant="gold">
              Return Home
            </ModernButton>
          </div>
        </div>
      </div>
    </div>
  );
}
