import crypto from "node:crypto";
import type { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export const ADMIN_SESSION_COOKIE = "swh_admin_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 12;

export interface AdminSession {
  sub: number;
  email: string;
  name: string;
  role: string;
  exp: number;
}

/**
 * Resolves runtime SESSION_SECRET from Cloudflare Workers env or Node process.env.
 * Never falls back to a hardcoded secret.
 */
export async function getSessionSecret(): Promise<string> {
  let secret: string | undefined;

  try {
    const context = await getCloudflareContext({ async: true });
    const env = context?.env as { SESSION_SECRET?: string } | undefined;
    secret = env?.SESSION_SECRET?.trim();
  } catch {
    // Fallback to process.env outside Cloudflare Workers request context
  }

  if (!secret) {
    secret = process.env.SESSION_SECRET?.trim();
  }

  if (!secret || secret.length < 32) {
    throw new Error(
      "SESSION_SECRET environment variable is missing or shorter than 32 characters."
    );
  }

  return secret;
}

/**
 * Creates an HMAC-SHA256 signed session token (`payload.signature`).
 */
export async function signSessionToken(payload: {
  sub: number;
  email: string;
  name: string;
  role: string;
}): Promise<string> {
  const secret = await getSessionSecret();
  const session: AdminSession = {
    sub: payload.sub,
    email: payload.email,
    name: payload.name,
    role: payload.role,
    exp: Date.now() + SESSION_TTL_SECONDS * 1000,
  };

  const encodedPayload = Buffer.from(JSON.stringify(session), "utf8").toString(
    "base64url"
  );
  const signature = crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");

  return `${encodedPayload}.${signature}`;
}

/**
 * Verifies an HMAC-SHA256 session token using constant-time digest comparison.
 */
export async function verifySessionToken(
  token: string
): Promise<AdminSession | null> {
  if (!token || typeof token !== "string") return null;

  const dotIndex = token.indexOf(".");
  if (dotIndex <= 0 || dotIndex !== token.lastIndexOf(".")) {
    return null;
  }

  const encodedPayload = token.slice(0, dotIndex);
  const providedSig = token.slice(dotIndex + 1);
  if (!encodedPayload || !providedSig) return null;

  let secret: string;
  try {
    secret = await getSessionSecret();
  } catch {
    return null;
  }

  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");

  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as Partial<AdminSession>;

    if (
      typeof parsed.sub !== "number" ||
      !Number.isInteger(parsed.sub) ||
      typeof parsed.email !== "string" ||
      typeof parsed.name !== "string" ||
      typeof parsed.role !== "string" ||
      typeof parsed.exp !== "number" ||
      parsed.exp <= Date.now()
    ) {
      return null;
    }

    return parsed as AdminSession;
  } catch {
    return null;
  }
}

/**
 * Reads and verifies the current authenticated admin session from HTTP-only cookies.
 */
export async function getAdminSession(): Promise<AdminSession | null> {
  const { cookies } = await import("next/headers");
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

/**
 * Hashes a plaintext password using bcryptjs (cost factor 10).
 */
export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10);
}

/**
 * Verifies a plaintext password against a stored bcrypt hash.
 */
export async function verifyPassword(
  plain: string,
  hash: string
): Promise<boolean> {
  if (!plain || !hash) return false;
  return bcrypt.compare(plain, hash);
}

/**
 * Standard cookie attributes for admin session cookies.
 */
export function getSessionCookieOptions(maxAge = SESSION_TTL_SECONDS) {
  return {
    name: ADMIN_SESSION_COOKIE,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

/**
 * Extracts real client IP behind Cloudflare Workers or reverse proxies.
 */
export function getClientIp(request: NextRequest): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

/**
 * Produces a short privacy-preserving SHA-256 IP digest for rate-limit keys and records.
 */
export function hashIp(ip: string): string {
  return crypto.createHash("sha256").update(ip).digest("hex").slice(0, 24);
}
