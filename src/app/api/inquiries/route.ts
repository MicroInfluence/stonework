import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getClientIp, hashIp } from "@/lib/auth";
import { checkRateLimit, insertInquiry } from "@/lib/db";
import { sendInquiryNotificationEmail } from "@/lib/email";
import {
  INQUIRY_TYPE_OPTIONS,
  inquirySchema,
  sanitizeRawInquiryBody,
} from "@/lib/validators/inquiry";

function generateReferenceCode(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `SWH-${datePart}-${randomPart}`;
}

export async function POST(request: NextRequest) {
  const ipHash = hashIp(getClientIp(request));

  try {
    const rateLimit = await checkRateLimit(
      `inquiry:ip:${ipHash}`,
      6,
      15 * 60 * 1000
    );

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many inquiries submitted from your connection. Please wait a few minutes or call 07065327077 directly.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateLimit.retryAfterSeconds),
          },
        }
      );
    }
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Service temporarily unavailable. Please try again or call 07065327077 directly.",
      },
      { status: 500 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return NextResponse.json(
      { ok: false, error: "Request body must be a JSON object." },
      { status: 400 }
    );
  }

  const sanitized = sanitizeRawInquiryBody(rawBody as Record<string, unknown>);

  // Silent honeypot drop to deter automated bots without alerting them
  if (sanitized.website.length > 0) {
    return NextResponse.json(
      {
        ok: true,
        referenceCode: generateReferenceCode(),
        inquiryTypeLabel: "Inquiry Received",
        emailSent: false,
      },
      { status: 201 }
    );
  }

  const parsed = inquirySchema.safeParse(sanitized);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const referenceCode = generateReferenceCode();
  const record = {
    referenceCode,
    inquiryType: data.inquiryType,
    visitorCategory: data.visitorCategory,
    fullName: data.fullName,
    organization: data.organization || "",
    phone: data.phone || "",
    email: data.email,
    location: data.location || "",
    details: data.details,
    clientIpHash: ipHash,
    createdAt: new Date().toISOString(),
  };

  try {
    await insertInquiry(record);
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not save your inquiry right now. Please try again or reach us at 07065327077.",
      },
      { status: 500 }
    );
  }

  const emailResult = await sendInquiryNotificationEmail(record);
  const inquiryTypeLabel =
    INQUIRY_TYPE_OPTIONS.find((item) => item.value === data.inquiryType)?.label ??
    data.inquiryType;

  return NextResponse.json(
    {
      ok: true,
      referenceCode,
      inquiryTypeLabel,
      emailSent: emailResult.sent,
    },
    { status: 201 }
  );
}
