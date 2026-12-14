import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { StoneworksBrandLockup } from "@/components/brand/StoneworksLogo";
import { getAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }

  return (
    <div className="flex min-h-screen flex-col justify-between bg-surface">
      <div className="h-1.5 w-full bg-obsidian">
        <div className="h-full w-1/3 bg-gold" />
      </div>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 py-12">
        <div className="rounded-3xl border border-hairline bg-canvas p-8 shadow-sm sm:p-10">
          <div className="mb-7 space-y-5">
            <StoneworksBrandLockup variant="light" showRc={false} compact />
            <div className="border-t border-hairline pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">
                Authorized Desk Access
              </p>
              <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">
                Admin Inquiry Console
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-body">
                Sign in to review incoming project inquiries, update follow-up
                status, and manage desk records.
              </p>
            </div>
          </div>

          <AdminLoginForm />

          <div className="mt-7 border-t border-hairline pt-5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-body transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return to Website
            </Link>
          </div>
        </div>
      </main>

      <footer className="py-5 text-center text-xs text-slate-muted">
        Stoneworks House Investment Limited &bull; Internal Inquiry Console
      </footer>
    </div>
  );
}
