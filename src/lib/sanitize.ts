const UNSAFE_CONTROL_CHARS_SINGLE = /[\u0000-\u001F\u007F]/g;
const UNSAFE_CONTROL_CHARS_MULTI = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/**
 * Removes NUL bytes and unsafe control characters for single-line inputs.
 */
export function sanitizeSingleLine(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(UNSAFE_CONTROL_CHARS_SINGLE, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Removes NUL bytes and unsafe control characters while keeping safe line breaks.
 */
export function sanitizeMultiline(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/\r\n/g, "\n")
    .replace(UNSAFE_CONTROL_CHARS_MULTI, "")
    .trim()
    .slice(0, maxLength);
}

/**
 * Normalizes email addresses cleanly (lowercased, trimmed, max 254 chars).
 */
export function normalizeEmail(input: unknown): string {
  return sanitizeSingleLine(input, 254).toLowerCase();
}

/**
 * Normalizes phone strings, keeping digits, optional leading +, spaces, parentheses, and hyphens.
 */
export function normalizePhone(input: unknown): string {
  const cleaned = sanitizeSingleLine(input, 32).replace(/[^0-9+\-\s()]/g, "");
  return cleaned.trim().slice(0, 24);
}

/**
 * Normalizes Nigerian phone numbers into canonical 234XXXXXXXXXX digits for comparison.
 */
export function canonicalNigerianPhoneDigits(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length === 11) {
    return `234${digits.slice(1)}`;
  }
  if (digits.startsWith("2340") && digits.length === 14) {
    return `234${digits.slice(4)}`;
  }
  return digits;
}

/**
 * Validates stored or outbound media/link URLs against a safe scheme allowlist.
 */
export function isSafeUrl(url: string): boolean {
  if (!url) return false;
  if (url.startsWith("/images/") || url.startsWith("/api/media/")) {
    return !url.includes("..");
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}
