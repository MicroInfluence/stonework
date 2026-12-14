import type { InquiryRecord } from "./db";
import {
  INQUIRY_TYPE_OPTIONS,
  VISITOR_CATEGORY_OPTIONS,
} from "./validators/inquiry";
import { getSiteUrl } from "@/config/site";

export interface EmailDeliveryResult {
  sent: boolean;
  skipped: boolean;
  error?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Sends optional inquiry notification via Resend REST API with 8s timeout.
 * Gracefully skips when RESEND_API_KEY or INQUIRY_NOTIFY_EMAIL is unset.
 */
export async function sendInquiryNotificationEmail(
  submission: InquiryRecord
): Promise<EmailDeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const notifyTo = process.env.INQUIRY_NOTIFY_EMAIL?.trim();
  const fromEmail =
    process.env.INQUIRY_FROM_EMAIL?.trim() ||
    "Stoneworks House Desk <onboarding@resend.dev>";

  if (!apiKey || !notifyTo) {
    return { sent: false, skipped: true };
  }

  const inquiryLabel =
    INQUIRY_TYPE_OPTIONS.find((item) => item.value === submission.inquiryType)
      ?.label ?? submission.inquiryType;
  const visitorLabel =
    VISITOR_CATEGORY_OPTIONS.find(
      (item) => item.value === submission.visitorCategory
    )?.label ?? submission.visitorCategory;
  const appUrl = getSiteUrl();

  const html = `
    <div style="font-family: Arial, sans-serif; color: #1C1E24; max-width: 640px; border: 1px solid #E5E1D8; border-radius: 8px; overflow: hidden;">
      <div style="background: #1C1E24; padding: 20px 24px; border-bottom: 4px solid #F2B91C;">
        <p style="margin: 0 0 4px; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #C98552;">
          RC: 1102286 &bull; Official Portal Inquiry
        </p>
        <h2 style="margin: 0; font-size: 18px; color: #F2B91C;">
          STONEWORKS HOUSE INVESTMENT LIMITED
        </h2>
      </div>
      <div style="padding: 24px; background: #FFFFFF;">
        <p style="margin: 0 0 16px; font-size: 15px;">
          New Inquiry Received &mdash; Reference <strong>${escapeHtml(submission.referenceCode)}</strong>
        </p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; color: #646A78; width: 150px;">Service / Type</td><td style="padding: 6px 0;"><strong>${escapeHtml(inquiryLabel)}</strong></td></tr>
          <tr><td style="padding: 6px 0; color: #646A78;">Visitor Category</td><td style="padding: 6px 0;">${escapeHtml(visitorLabel)}</td></tr>
          <tr><td style="padding: 6px 0; color: #646A78;">Full Name</td><td style="padding: 6px 0;">${escapeHtml(submission.fullName)}</td></tr>
          <tr><td style="padding: 6px 0; color: #646A78;">Organization</td><td style="padding: 6px 0;">${escapeHtml(submission.organization || "Individual / Not specified")}</td></tr>
          <tr><td style="padding: 6px 0; color: #646A78;">Phone</td><td style="padding: 6px 0;">${escapeHtml(submission.phone || "Not provided")}</td></tr>
          <tr><td style="padding: 6px 0; color: #646A78;">Email</td><td style="padding: 6px 0;">${escapeHtml(submission.email)}</td></tr>
          <tr><td style="padding: 6px 0; color: #646A78;">Location</td><td style="padding: 6px 0;">${escapeHtml(submission.location)}</td></tr>
        </table>
        <div style="margin-top: 18px; padding: 14px 16px; background: #FAF8F4; border-left: 3px solid #C98552;">
          <p style="margin: 0 0 6px; font-size: 11px; color: #8F5327; text-transform: uppercase; letter-spacing: 0.08em;">Project / Inquiry Details</p>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.55;">${escapeHtml(submission.details)}</p>
        </div>
        <p style="margin: 18px 0 0; font-size: 12px; color: #646A78;">
          Submitted via ${escapeHtml(appUrl)}/contact
        </p>
      </div>
    </div>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [notifyTo],
        reply_to: submission.email,
        subject: `[${submission.referenceCode}] ${inquiryLabel} — ${submission.fullName}`,
        html,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      return { sent: false, skipped: false, error: `HTTP ${response.status}` };
    }
    return { sent: true, skipped: false };
  } catch (err) {
    return {
      sent: false,
      skipped: false,
      error: err instanceof Error ? err.message : "Unknown email error",
    };
  }
}
