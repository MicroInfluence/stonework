import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      admin: {
        id: session.sub,
        email: session.email,
        fullName: session.name,
        role: session.role,
      },
    },
    { status: 200, headers: { "Cache-Control": "private, no-store" } }
  );
}
