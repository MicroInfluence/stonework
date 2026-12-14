import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  deleteInquiryById,
  INQUIRY_STATUS_VALUES,
  type InquiryStatus,
  updateInquiryById,
} from "@/lib/db";
import { sanitizeMultiline, sanitizeSingleLine } from "@/lib/sanitize";

function parsePositiveId(rawId: string): number | null {
  const num = Number(rawId);
  if (!Number.isInteger(num) || num <= 0) return null;
  return num;
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  const { id: rawId } = await context.params;
  const id = parsePositiveId(rawId);
  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Invalid inquiry ID." },
      { status: 400 }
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
  const status = sanitizeSingleLine(raw.status, 32) as InquiryStatus;
  if (!INQUIRY_STATUS_VALUES.includes(status)) {
    return NextResponse.json(
      { ok: false, error: "Invalid inquiry status." },
      { status: 400 }
    );
  }

  const internalNote = sanitizeMultiline(raw.internalNote ?? "", 1000);

  try {
    const updated = await updateInquiryById(id, { status, internalNote });
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Inquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { ok: true, inquiry: updated },
      { status: 200, headers: { "Cache-Control": "private, no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to update inquiry right now." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  const { id: rawId } = await context.params;
  const id = parsePositiveId(rawId);
  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Invalid inquiry ID." },
      { status: 400 }
    );
  }

  try {
    const deleted = await deleteInquiryById(id);
    if (!deleted) {
      return NextResponse.json(
        { ok: false, error: "Inquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { ok: true },
      { status: 200, headers: { "Cache-Control": "private, no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to delete inquiry right now." },
      { status: 500 }
    );
  }
}
