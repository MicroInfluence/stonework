import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getInquiryStats, listInquiries } from "@/lib/db";
import { sanitizeSingleLine } from "@/lib/sanitize";

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  const params = request.nextUrl.searchParams;
  const status = sanitizeSingleLine(params.get("status") ?? "", 32);
  const service = sanitizeSingleLine(params.get("service") ?? "", 64);
  const search = sanitizeSingleLine(params.get("q") ?? "", 120);

  try {
    const [stats, inquiries] = await Promise.all([
      getInquiryStats(),
      listInquiries({ status, service, search, limit: 200 }),
    ]);

    return NextResponse.json(
      { ok: true, stats, inquiries },
      { status: 200, headers: { "Cache-Control": "private, no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to load inquiries right now." },
      { status: 500, headers: { "Cache-Control": "private, no-store" } }
    );
  }
}
