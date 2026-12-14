import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { checkRateLimit, getDatabase, insertInquiry } from "../src/lib/db.ts";
import {
  canonicalNigerianPhoneDigits,
  isSafeUrl,
  normalizeEmail,
  normalizePhone,
  sanitizeMultiline,
  sanitizeSingleLine,
} from "../src/lib/sanitize.ts";
import {
  INQUIRY_TYPE_OPTIONS,
  inquirySchema,
  sanitizeRawInquiryBody,
} from "../src/lib/validators/inquiry.ts";

test("sanitization helpers strip control bytes and enforce safe URLs", () => {
  assert.equal(sanitizeSingleLine("  Hello\u0000\nWorld  ", 50), "Hello World");
  assert.equal(
    sanitizeMultiline("Line 1\r\nLine 2\u0000\u0007", 50),
    "Line 1\nLine 2"
  );
  assert.equal(normalizeEmail("  USER@Example.COM "), "user@example.com");
  assert.equal(normalizePhone(" +234 706-532-7077<script> "), "+234 706-532-7077");
  assert.equal(canonicalNigerianPhoneDigits("07065327077"), "2347065327077");
  assert.equal(canonicalNigerianPhoneDigits("+234 706 532 7077"), "2347065327077");

  assert.equal(isSafeUrl("/images/hero-infrastructure.jpg"), true);
  assert.equal(isSafeUrl("https://stoneworks.example.com"), true);
  assert.equal(isSafeUrl("javascript:alert(1)"), false);
  assert.equal(isSafeUrl("data:text/html,<script>"), false);
  assert.equal(isSafeUrl("/images/../secret"), false);
});

test("inquiry validator accepts minimalist and full payloads and enforces privacy acceptance", () => {
  assert.equal(INQUIRY_TYPE_OPTIONS.length, 7);

  for (const option of INQUIRY_TYPE_OPTIONS) {
    const clean = sanitizeRawInquiryBody({
      inquiryType: option.value,
      fullName: "Amina Bello",
      email: "amina@example.com",
      details: "Requesting information and project schedule for upcoming phase.",
      privacyAccepted: true,
    });
    const parsed = inquirySchema.safeParse(clean);
    assert.equal(parsed.success, true, `Expected ${option.value} to validate`);
  }

  const missingPrivacy = inquirySchema.safeParse(
    sanitizeRawInquiryBody({
      inquiryType: "general-contracts",
      fullName: "Amina Bello",
      email: "amina@example.com",
      details: "Valid message body longer than ten characters.",
      privacyAccepted: false,
    })
  );
  assert.equal(missingPrivacy.success, false);

  const invalid = inquirySchema.safeParse(
    sanitizeRawInquiryBody({
      inquiryType: "invalid-service",
      fullName: "A",
      phone: "123",
      email: "not-an-email",
      details: "short",
      privacyAccepted: true,
    })
  );
  assert.equal(invalid.success, false);
});

test("SQLite persistence stores SQL injection strings safely and enforces rate limits", () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "stoneworks-test-"));
  const dbPath = path.join(tempDir, "test.sqlite");
  const db = getDatabase(dbPath);

  try {
    const payload = {
      referenceCode: "SWH-20261214-TEST",
      inquiryType: "construction-of-roads",
      visitorCategory: "private",
      fullName: "Robert'); DROP TABLE inquiries;--",
      organization: "",
      phone: "",
      email: "test@example.com",
      location: "",
      details: "Checking parameterized query safety with literal SQL characters.",
      clientIpHash: "abc123",
      createdAt: new Date().toISOString(),
    };

    insertInquiry(payload, db);

    const saved = db
      .prepare("SELECT full_name FROM inquiries WHERE reference_code = ?")
      .get("SWH-20261214-TEST") as { full_name: string } | undefined;
    assert.equal(saved?.full_name, payload.fullName);

    const now = 1_700_000_000_000;
    for (let i = 0; i < 5; i++) {
      const res = checkRateLimit("inquiry:ip:test", 5, 15 * 60 * 1000, db, now + i);
      assert.equal(res.allowed, true);
    }

    const blocked = checkRateLimit("inquiry:ip:test", 5, 15 * 60 * 1000, db, now + 10);
    assert.equal(blocked.allowed, false);
    assert.ok(blocked.retryAfterSeconds > 0);
  } finally {
    db.close();
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});
