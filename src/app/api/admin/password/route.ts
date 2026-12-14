import { NextRequest, NextResponse } from "next/server";
import {
  getAdminSession,
  getClientIp,
  hashIp,
  hashPassword,
  verifyPassword,
} from "@/lib/auth";
import {
  checkRateLimit,
  findAdminById,
  updateAdminPasswordHash,
} from "@/lib/db";

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  const ipHash = hashIp(getClientIp(request));

  try {
    const rateLimit = await checkRateLimit(
      `admin:pw:${session.sub}:${ipHash}`,
      5,
      15 * 60 * 1000
    );

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many password change attempts. Please wait before trying again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateLimit.retryAfterSeconds),
          },
        }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { ok: false, error: "Request body must be a JSON object." },
        { status: 400 }
      );
    }

    const raw = body as Record<string, unknown>;
    const currentPassword =
      typeof raw.currentPassword === "string" ? raw.currentPassword : "";
    const newPassword =
      typeof raw.newPassword === "string" ? raw.newPassword : "";

    if (!currentPassword || currentPassword.length > 128) {
      return NextResponse.json(
        { ok: false, error: "Please enter your current password." },
        { status: 400 }
      );
    }

    if (newPassword.length < 10 || newPassword.length > 128) {
      return NextResponse.json(
        {
          ok: false,
          error: "New password must be between 10 and 128 characters.",
        },
        { status: 400 }
      );
    }

    if (newPassword === currentPassword) {
      return NextResponse.json(
        {
          ok: false,
          error: "New password must be different from your current password.",
        },
        { status: 400 }
      );
    }

    const admin = await findAdminById(session.sub);
    if (!admin) {
      return NextResponse.json(
        { ok: false, error: "Admin account not found." },
        { status: 404 }
      );
    }

    const matches = await verifyPassword(currentPassword, admin.passwordHash);
    if (!matches) {
      return NextResponse.json(
        { ok: false, error: "Current password is incorrect." },
        { status: 400 }
      );
    }

    const nextHash = await hashPassword(newPassword);
    await updateAdminPasswordHash(admin.id, nextHash);

    return NextResponse.json(
      { ok: true },
      { status: 200, headers: { "Cache-Control": "private, no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to update password right now." },
      { status: 500 }
    );
  }
}
