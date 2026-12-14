import { NextRequest, NextResponse } from "next/server";
import {
  getClientIp,
  getSessionCookieOptions,
  hashIp,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";
import { checkRateLimit, findAdminByEmail } from "@/lib/db";
import { normalizeEmail } from "@/lib/sanitize";

export async function POST(request: NextRequest) {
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
  const email = normalizeEmail(raw.email);
  const password = typeof raw.password === "string" ? raw.password : "";

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!password || password.length > 128) {
    return NextResponse.json(
      { ok: false, error: "Please enter your password." },
      { status: 400 }
    );
  }

  const ipHash = hashIp(getClientIp(request));

  try {
    const [ipLimit, pairLimit] = await Promise.all([
      checkRateLimit(`admin:login:ip:${ipHash}`, 10, 15 * 60 * 1000),
      checkRateLimit(
        `admin:login:ip_email:${ipHash}:${email}`,
        5,
        15 * 60 * 1000
      ),
    ]);

    if (!ipLimit.allowed || !pairLimit.allowed) {
      const retryAfter = Math.max(
        ipLimit.allowed ? 0 : ipLimit.retryAfterSeconds,
        pairLimit.allowed ? 0 : pairLimit.retryAfterSeconds
      );
      return NextResponse.json(
        {
          ok: false,
          error: "Too many sign-in attempts. Please wait before trying again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(Math.max(1, retryAfter)),
          },
        }
      );
    }

    const admin = await findAdminByEmail(email);
    const valid = admin
      ? await verifyPassword(password, admin.passwordHash)
      : false;

    if (!admin || !valid) {
      return NextResponse.json(
        { ok: false, error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = await signSessionToken({
      sub: admin.id,
      email: admin.email,
      name: admin.fullName,
      role: admin.role,
    });

    const response = NextResponse.json(
      {
        ok: true,
        admin: {
          id: admin.id,
          email: admin.email,
          fullName: admin.fullName,
          role: admin.role,
        },
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );

    response.cookies.set({
      ...getSessionCookieOptions(),
      value: token,
    });

    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process sign-in right now." },
      { status: 500 }
    );
  }
}
