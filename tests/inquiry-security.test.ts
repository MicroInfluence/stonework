import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  hashPassword,
  signSessionToken,
  verifyPassword,
  verifySessionToken,
} from "../src/lib/auth.ts";
import {
  checkRateLimit,
  deleteInquiryById,
  findAdminByEmail,
  getDatabase,
  getInquiryStats,
  insertInquiry,
  listInquiries,
  updateAdminPasswordHash,
  updateInquiryById,
  upsertAdminUser,
} from "../src/lib/db.ts";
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

test("DB persistence stores SQL injection strings safely, tracks admin workflow, and enforces rate limits", async () => {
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
      phone: "07065327077",
      email: "test@example.com",
      location: "",
      details: "Checking parameterized query safety with literal SQL characters.",
      clientIpHash: "abc123",
      createdAt: new Date().toISOString(),
    };

    await insertInquiry(payload, db);

    const rows = await listInquiries({ search: "Robert" }, db);
    assert.equal(rows.length, 1);
    assert.equal(rows[0]?.fullName, payload.fullName);
    assert.equal(rows[0]?.status, "new");

    const updated = await updateInquiryById(
      rows[0].id,
      { status: "in_review", internalNote: "Assigned to civil engineering desk." },
      db
    );
    assert.equal(updated?.status, "in_review");
    assert.equal(updated?.internalNote, "Assigned to civil engineering desk.");

    const stats = await getInquiryStats(db);
    assert.equal(stats.total, 1);
    assert.equal(stats.inReviewCount, 1);

    const deleted = await deleteInquiryById(rows[0].id, db);
    assert.equal(deleted, true);

    const now = 1_700_000_000_000;
    for (let i = 0; i < 5; i++) {
      const res = await checkRateLimit("inquiry:ip:test", 5, 15 * 60 * 1000, db, now + i);
      assert.equal(res.allowed, true);
    }

    const blocked = await checkRateLimit("inquiry:ip:test", 5, 15 * 60 * 1000, db, now + 10);
    assert.equal(blocked.allowed, false);
    assert.ok(blocked.retryAfterSeconds > 0);
  } finally {
    db.close();
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test("Admin password hashing and HMAC session tokens verify cleanly", async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "stoneworks-auth-"));
  const dbPath = path.join(tempDir, "auth.sqlite");
  const db = getDatabase(dbPath);
  const prevSecret = process.env.SESSION_SECRET;
  process.env.SESSION_SECRET = "0123456789abcdef0123456789abcdef";

  try {
    const initialHash = await hashPassword("InitialStrongPass!99");
    await upsertAdminUser(
      {
        email: "admin@stoneworks.test",
        fullName: "Test Admin",
        role: "admin",
        passwordHash: initialHash,
      },
      db
    );

    const admin = await findAdminByEmail("ADMIN@stoneworks.test", db);
    assert.ok(admin);
    assert.equal(await verifyPassword("InitialStrongPass!99", admin.passwordHash), true);
    assert.equal(await verifyPassword("WrongPassword", admin.passwordHash), false);

    const nextHash = await hashPassword("RotatedStrongPass!88");
    await updateAdminPasswordHash(admin.id, nextHash, db);
    const refreshed = await findAdminByEmail("admin@stoneworks.test", db);
    assert.ok(refreshed);
    assert.equal(await verifyPassword("RotatedStrongPass!88", refreshed.passwordHash), true);

    const token = await signSessionToken({
      sub: refreshed.id,
      email: refreshed.email,
      name: refreshed.fullName,
      role: refreshed.role,
    });
    const verified = await verifySessionToken(token);
    assert.equal(verified?.sub, refreshed.id);
    assert.equal(verified?.email, refreshed.email);
    assert.equal(await verifySessionToken(`${token}tamper`), null);
  } finally {
    if (prevSecret === undefined) {
      delete process.env.SESSION_SECRET;
    } else {
      process.env.SESSION_SECRET = prevSecret;
    }
    db.close();
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});
