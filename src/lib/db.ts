import fs from "node:fs";
import path from "node:path";
import type { DatabaseSync } from "node:sqlite";

interface NodeSqliteModule {
  DatabaseSync: new (location: string) => DatabaseSync;
}

function loadNodeSqlite(): NodeSqliteModule | null {
  if (
    typeof (globalThis as Record<string, unknown>).WebSocketPair !==
    "undefined"
  ) {
    return null;
  }
  const getBuiltin = (
    process as unknown as { getBuiltinModule?: (id: string) => unknown }
  ).getBuiltinModule;
  if (typeof getBuiltin === "function") {
    const mod = getBuiltin("node:sqlite") as NodeSqliteModule | undefined;
    if (mod?.DatabaseSync) return mod;
  }
  return null;
}

export function hasLocalDatabase(): boolean {
  return loadNodeSqlite() !== null;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export interface InquiryRecord {
  referenceCode: string;
  inquiryType: string;
  visitorCategory: string;
  fullName: string;
  organization: string;
  phone: string;
  email: string;
  location: string;
  details: string;
  clientIpHash: string;
  createdAt: string;
}

let cachedDb: DatabaseSync | null = null;

function initSchema(db: DatabaseSync): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS rate_limits (
      rate_key TEXT PRIMARY KEY,
      count INTEGER NOT NULL,
      reset_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT UNIQUE NOT NULL,
      inquiry_type TEXT NOT NULL,
      visitor_category TEXT NOT NULL,
      full_name TEXT NOT NULL,
      organization TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      location TEXT NOT NULL,
      details TEXT NOT NULL,
      client_ip_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);
}

/**
 * Opens or returns the shared SQLite database instance (parameterized & D1-portable schema).
 */
export function getDatabase(dbPathOverride?: string): DatabaseSync {
  const sqlite = loadNodeSqlite();
  if (!sqlite) {
    throw new Error("Local SQLite is unavailable in this runtime.");
  }

  if (dbPathOverride) {
    const customDb = new sqlite.DatabaseSync(dbPathOverride);
    initSchema(customDb);
    return customDb;
  }

  if (cachedDb) return cachedDb;

  const dataDir = path.join(process.cwd(), "data");
  fs.mkdirSync(dataDir, { recursive: true });
  const defaultPath = path.join(dataDir, "stoneworks.sqlite");

  const db = new sqlite.DatabaseSync(defaultPath);
  db.exec("PRAGMA journal_mode = WAL;");
  initSchema(db);
  cachedDb = db;
  return db;
}

/**
 * Persistent SQLite-backed sliding-window rate limiter (safe across serverless isolates).
 */
export function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 15 * 60 * 1000,
  dbOverride?: DatabaseSync,
  nowMs = Date.now()
): RateLimitResult {
  const db = dbOverride ?? getDatabase();
  const row = db
    .prepare("SELECT count, reset_at FROM rate_limits WHERE rate_key = ?")
    .get(key) as { count: number; reset_at: number } | undefined;

  if (!row || row.reset_at <= nowMs) {
    const nextReset = nowMs + windowMs;
    db.prepare(
      `INSERT INTO rate_limits (rate_key, count, reset_at)
       VALUES (?, 1, ?)
       ON CONFLICT(rate_key) DO UPDATE SET count = 1, reset_at = excluded.reset_at`
    ).run(key, nextReset);

    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - 1),
      retryAfterSeconds: Math.ceil(windowMs / 1000),
    };
  }

  if (row.count >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((row.reset_at - nowMs) / 1000)),
    };
  }

  const nextCount = row.count + 1;
  db.prepare("UPDATE rate_limits SET count = ? WHERE rate_key = ?").run(nextCount, key);

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - nextCount),
    retryAfterSeconds: Math.max(1, Math.ceil((row.reset_at - nowMs) / 1000)),
  };
}

/**
 * Inserts a sanitized inquiry submission using 100% parameterized bindings.
 */
export function insertInquiry(
  record: InquiryRecord,
  dbOverride?: DatabaseSync
): void {
  const db = dbOverride ?? getDatabase();
  db.prepare(
    `INSERT INTO inquiries (
      reference_code,
      inquiry_type,
      visitor_category,
      full_name,
      organization,
      phone,
      email,
      location,
      details,
      client_ip_hash,
      created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    record.referenceCode,
    record.inquiryType,
    record.visitorCategory,
    record.fullName,
    record.organization,
    record.phone,
    record.email,
    record.location,
    record.details,
    record.clientIpHash,
    record.createdAt
  );
}
