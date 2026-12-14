"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Phone } from "lucide-react";
import { COMPANY } from "@/config/company";
import { INQUIRY_TYPE_OPTIONS } from "@/lib/validators/inquiry";

interface SubmissionSuccess {
  referenceCode: string;
  inquiryTypeLabel: string;
}

const VALID_SERVICE_SET = new Set<string>(
  INQUIRY_TYPE_OPTIONS.map((item) => item.value)
);

export function InquiryForm() {
  const searchParams = useSearchParams();
  const initialQueryService = searchParams.get("service")?.trim() ?? "";
  const initialService = VALID_SERVICE_SET.has(initialQueryService)
    ? initialQueryService
    : "general-contracts";

  const [inquiryType, setInquiryType] = useState<string>(initialService);
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [details, setDetails] = useState<string>("");
  const [privacyAccepted, setPrivacyAccepted] = useState<boolean>(false);
  const [website, setWebsite] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  const activeCategoryLabel =
    INQUIRY_TYPE_OPTIONS.find((item) => item.value === inquiryType)?.label ??
    "General Inquiries";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const localErrors: Record<string, string> = {};
    if (!VALID_SERVICE_SET.has(inquiryType)) {
      localErrors.inquiryType = "Please select an inquiry category.";
    }
    if (fullName.trim().length < 2) {
      localErrors.fullName = "Please enter your name.";
    }
    if (phone.trim() !== "" && phone.replace(/\D/g, "").length < 7) {
      localErrors.phone = "Please enter a valid phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      localErrors.email = "Please enter a valid email address.";
    }
    if (details.trim().length < 10) {
      localErrors.details = "Please enter at least 10 characters in your message.";
    }
    if (!privacyAccepted) {
      localErrors.privacyAccepted =
        "Please confirm you have read and understood the privacy policy.";
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setFormError("Please check the highlighted fields.");
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          fullName,
          phone,
          email,
          details,
          privacyAccepted,
          website,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setFormError(
          data.error || "Unable to send your message. Please try again."
        );
        if (data.fieldErrors && typeof data.fieldErrors === "object") {
          setFieldErrors(data.fieldErrors);
        }
        return;
      }

      setSuccess({
        referenceCode: data.referenceCode,
        inquiryTypeLabel: data.inquiryTypeLabel,
      });
      setFullName("");
      setPhone("");
      setEmail("");
      setDetails("");
      setPrivacyAccepted(false);
    } catch {
      setFormError(
        `Network error while sending message. Please try again or call ${COMPANY.phones[0].display}.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="space-y-6 pt-2">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-success">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Message Received
          </h1>
          <p className="text-sm leading-relaxed text-slate-body">
            Thank you for contacting{" "}
            <strong className="text-ink">{COMPANY.legalName}</strong> regarding{" "}
            <strong className="text-bronze-deep">{success.inquiryTypeLabel}</strong>.
          </p>
        </div>

        <div className="border-l-2 border-gold pl-4">
          <p className="text-xs uppercase tracking-wider text-slate-muted">
            Reference Number
          </p>
          <p className="mt-0.5 tabular-nums text-lg font-bold text-ink">
            {success.referenceCode}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-2">
          <button
            type="button"
            onClick={() => setSuccess(null)}
            className="text-xs font-semibold uppercase tracking-wider text-ink underline decoration-gold decoration-2 underline-offset-4 hover:text-bronze-deep"
          >
            Send another message
          </button>
          <a
            href={COMPANY.phones[0].telHref}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-bronze-deep hover:underline"
          >
            <Phone className="h-3.5 w-3.5" />
            Call {COMPANY.phones[0].display}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Compact Top Category Selector (matching reference) */}
      <div>
        <label htmlFor="inquiryType" className="sr-only">
          Select Inquiry Category
        </label>
        <select
          id="inquiryType"
          name="inquiryType"
          value={inquiryType}
          onChange={(e) => {
            setInquiryType(e.target.value);
            setFieldErrors((prev) => ({ ...prev, inquiryType: "" }));
          }}
          className="cursor-pointer rounded-md bg-gold px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-gold-wordmark focus:outline-none"
        >
          <option value="">Please select...</option>
          {INQUIRY_TYPE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {fieldErrors.inquiryType && (
          <p className="mt-1.5 text-xs font-medium text-error">
            {fieldErrors.inquiryType}
          </p>
        )}
      </div>

      {/* Dynamic Clean Heading */}
      <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {activeCategoryLabel}
      </h1>

      {formError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-error/30 bg-red-50 p-3.5 text-sm text-error"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      {/* Honeypot field hidden from human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Minimalist Single-Column Stacked Inputs */}
      <div className="space-y-5">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Name <span className="text-bronze-deep">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            maxLength={120}
            placeholder="Your name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              setFieldErrors((prev) => ({ ...prev, fullName: "" }));
            }}
            className="w-full rounded-md border border-hairline-strong bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-slate-muted focus:border-obsidian focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs font-medium text-error">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            maxLength={24}
            placeholder="Phone"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setFieldErrors((prev) => ({ ...prev, phone: "" }));
            }}
            className="w-full rounded-md border border-hairline-strong bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-slate-muted focus:border-obsidian focus:outline-none"
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs font-medium text-error">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Email <span className="text-bronze-deep">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={254}
            placeholder="john.doe@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setFieldErrors((prev) => ({ ...prev, email: "" }));
            }}
            className="w-full rounded-md border border-hairline-strong bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-slate-muted focus:border-obsidian focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs font-medium text-error">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="details"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Message <span className="text-bronze-deep">*</span>
          </label>
          <textarea
            id="details"
            name="details"
            required
            rows={5}
            maxLength={5000}
            placeholder="Your message"
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
              setFieldErrors((prev) => ({ ...prev, details: "" }));
            }}
            className="w-full rounded-md border border-hairline-strong bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-slate-muted focus:border-obsidian focus:outline-none"
          />
          {fieldErrors.details && (
            <p className="mt-1 text-xs font-medium text-error">
              {fieldErrors.details}
            </p>
          )}
        </div>

        <div>
          <label className="flex items-start gap-2.5 text-sm text-slate-body">
            <input
              type="checkbox"
              checked={privacyAccepted}
              onChange={(e) => {
                setPrivacyAccepted(e.target.checked);
                setFieldErrors((prev) => ({ ...prev, privacyAccepted: "" }));
              }}
              className="mt-1 h-4 w-4 rounded border-hairline-strong accent-obsidian"
            />
            <span>
              I have read and understood the{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-bronze-deep underline underline-offset-2 hover:text-ink"
              >
                privacy policy
              </Link>
              . <span className="text-bronze-deep">*</span>
            </span>
          </label>
          {fieldErrors.privacyAccepted && (
            <p className="mt-1 text-xs font-medium text-error">
              {fieldErrors.privacyAccepted}
            </p>
          )}
        </div>
      </div>

      {/* Crisp Outlined SEND Button */}
      <div className="pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="cursor-pointer rounded-md border-2 border-gold-deep bg-canvas px-8 py-2.5 text-xs font-bold uppercase tracking-widest text-ink transition-colors hover:bg-obsidian hover:border-obsidian hover:text-gold disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Send"}
        </button>
      </div>
    </form>
  );
}
