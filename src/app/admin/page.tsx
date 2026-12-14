import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { getAdminSession } from "@/lib/auth";
import { getInquiryStats, listInquiries } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [stats, inquiries] = await Promise.all([
    getInquiryStats(),
    listInquiries({ limit: 200 }),
  ]);

  return (
    <AdminDashboard
      admin={session}
      initialStats={stats}
      initialInquiries={inquiries}
    />
  );
}
