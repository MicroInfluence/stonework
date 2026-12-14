import fs from "node:fs";
import path from "node:path";
import type { DatabaseSync } from "node:sqlite";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export const INQUIRY_STATUS_VALUES = [
  "new",
  "in_review",
  "contacted",
  "closed",
] as const;

export type InquiryStatus = (typeof INQUIRY_STATUS_VALUES)[number];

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

export interface StoredInquiry extends InquiryRecord {
  id: number;
  status: InquiryStatus;
  internalNote: string;
  updatedAt: string;
}

export interface InquiryStats {
  total: number;
  newCount: number;
  inReviewCount: number;
  contactedCount: number;
  closedCount: number;
  last7Days: number;
}

export interface AdminUserRecord {
  id: number;
  email: string;
  fullName: string;
  role: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
}

export interface InquiryFilters {
  status?: string;
  service?: string;
  search?: string;
  limit?: number;
}

interface NodeSqliteModule {
  DatabaseSync: new (location: string) => DatabaseSync;
}

interface D1PreparedLike {
  bind: (...values: unknown[]) => D1PreparedLike;
  first: <T = Record<string, unknown>>() => Promise<T | null>;
  all: <T = Record<string, unknown>>() => Promise<{ results?: T[] }>;
  run: () => Promise<{ meta?: { changes?: number } }>;
}

interface D1DatabaseLike {
  prepare: (sql: string) => D1PreparedLike;
}

interface QueryExecutor {
  first: <T = Record<string, unknown>>(
    sql: string,
    params?: unknown[]
  ) => Promise<T | null>;
  all: <T = Record<string, unknown>>(
    sql: string,
    params?: unknown[]
  ) => Promise<T[]>;
  run: (sql: string, params?: unknown[]) => Promise<{ changes: number }>;
}

let cachedDb: DatabaseSync | null = null;

function loadNodeSqlite(): NodeSqliteModule | null {
  if (
    typeof (globalThis as Record<string, unknown>).WebSocketPair !== "undefined"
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
      visitor_category TEXT NOT NULL DEFAULT 'general',
      full_name TEXT NOT NULL,
      organization TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL,
      location TEXT NOT NULL DEFAULT '',
      details TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      internal_note TEXT NOT NULL DEFAULT '',
      client_ip_hash TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT ''
    );

    CREATE INDEX IF NOT EXISTS idx_inquiries_status_created
      ON inquiries (status, created_at DESC);

    CREATE INDEX IF NOT EXISTS idx_inquiries_created
      ON inquiries (created_at DESC);

    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      full_name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);
}

/**
 * Opens or returns the local Node SQLite instance for tests and local Node execution.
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

async function getD1Binding(): Promise<D1DatabaseLike | null> {
  try {
    const context = await getCloudflareContext({ async: true });
    const env = context?.env as { DB?: D1DatabaseLike } | undefined;
    if (env?.DB && typeof env.DB.prepare === "function") {
      return env.DB;
    }
  } catch {
    // Outside Cloudflare OpenNext request context (e.g. unit tests)
  }
  return null;
}

function wrapSqlite(db: DatabaseSync): QueryExecutor {
  return {
    async first<T>(sql: string, params: unknown[] = []): Promise<T | null> {
      const row = db
        .prepare(sql)
        .get(...(params as (string | number | null | Uint8Array)[])) as
        | T
        | undefined;
      return row ?? null;
    },
    async all<T>(sql: string, params: unknown[] = []): Promise<T[]> {
      const rows = db
        .prepare(sql)
        .all(...(params as (string | number | null | Uint8Array)[])) as T[];
      return rows;
    },
    async run(
      sql: string,
      params: unknown[] = []
    ): Promise<{ changes: number }> {
      const info = db
        .prepare(sql)
        .run(...(params as (string | number | null | Uint8Array)[]));
      return { changes: Number(info.changes ?? 0) };
    },
  };
}

function wrapD1(d1: D1DatabaseLike): QueryExecutor {
  return {
    async first<T>(sql: string, params: unknown[] = []): Promise<T | null> {
      const stmt =
        params.length > 0 ? d1.prepare(sql).bind(...params) : d1.prepare(sql);
      return (await stmt.first<T>()) ?? null;
    },
    async all<T>(sql: string, params: unknown[] = []): Promise<T[]> {
      const stmt =
        params.length > 0 ? d1.prepare(sql).bind(...params) : d1.prepare(sql);
      const res = await stmt.all<T>();
      return res.results ?? [];
    },
    async run(
      sql: string,
      params: unknown[] = []
    ): Promise<{ changes: number }> {
      const stmt =
        params.length > 0 ? d1.prepare(sql).bind(...params) : d1.prepare(sql);
      const res = await stmt.run();
      return { changes: Number(res.meta?.changes ?? 0) };
    },
  };
}

async function getExecutor(dbOverride?: DatabaseSync): Promise<QueryExecutor> {
  if (dbOverride) {
    return wrapSqlite(dbOverride);
  }

  const d1 = await getD1Binding();
  if (d1) {
    return wrapD1(d1);
  }

  return wrapSqlite(getDatabase());
}

/**
 * Checks whether either Cloudflare D1 or local Node SQLite is available.
 */
export async function hasDatabase(): Promise<boolean> {
  const d1 = await getD1Binding();
  if (d1) return true;
  return loadNodeSqlite() !== null;
}

interface RawInquiryRow {
  id: number;
  reference_code: string;
  inquiry_type: string;
  visitor_category: string;
  full_name: string;
  organization: string;
  phone: string;
  email: string;
  location: string;
  details: string;
  status: string;
  internal_note: string;
  client_ip_hash: string;
  created_at: string;
  updated_at: string;
}

function normalizeStatus(raw: string): InquiryStatus {
  if (
    raw === "new" ||
    raw === "in_review" ||
    raw === "contacted" ||
    raw === "closed"
  ) {
    return raw;
  }
  return "new";
}

function mapInquiryRow(row: RawInquiryRow): StoredInquiry {
  return {
    id: Number(row.id),
    referenceCode: row.reference_code,
    inquiryType: row.inquiry_type,
    visitorCategory: row.visitor_category,
    fullName: row.full_name,
    organization: row.organization,
    phone: row.phone,
    email: row.email,
    location: row.location,
    details: row.details,
    status: normalizeStatus(row.status),
    internalNote: row.internal_note ?? "",
    clientIpHash: row.client_ip_hash,
    createdAt: row.created_at,
    updatedAt: row.updated_at || row.created_at,
  };
}

interface RawAdminRow {
  id: number;
  email: string;
  full_name: string;
  role: string;
  password_hash: string;
  created_at: string;
  updated_at: string;
}

function mapAdminRow(row: RawAdminRow): AdminUserRecord {
  return {
    id: Number(row.id),
    email: row.email,
    fullName: row.full_name,
    role: row.role,
    passwordHash: row.password_hash,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/**
 * Persistent D1/SQLite-backed sliding-window rate limiter (safe across Workers isolates).
 */
export async function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 15 * 60 * 1000,
  dbOverride?: DatabaseSync,
  nowMs = Date.now()
): Promise<RateLimitResult> {
  const db = await getExecutor(dbOverride);
  const row = await db.first<{ count: number; reset_at: number }>(
    "SELECT count, reset_at FROM rate_limits WHERE rate_key = ?",
    [key]
  );

  if (!row || Number(row.reset_at) <= nowMs) {
    const nextReset = nowMs + windowMs;
    await db.run(
      `INSERT INTO rate_limits (rate_key, count, reset_at)
       VALUES (?, 1, ?)
       ON CONFLICT(rate_key) DO UPDATE SET count = 1, reset_at = excluded.reset_at`,
      [key, nextReset]
    );

    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - 1),
      retryAfterSeconds: Math.ceil(windowMs / 1000),
    };
  }

  const currentCount = Number(row.count);
  const resetAt = Number(row.reset_at);

  if (currentCount >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((resetAt - nowMs) / 1000)),
    };
  }

  const nextCount = currentCount + 1;
  await db.run("UPDATE rate_limits SET count = ? WHERE rate_key = ?", [
    nextCount,
    key,
  ]);

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - nextCount),
    retryAfterSeconds: Math.max(1, Math.ceil((resetAt - nowMs) / 1000)),
  };
}

/**
 * Inserts a sanitized inquiry submission using 100% parameterized bindings.
 */
export async function insertInquiry(
  record: InquiryRecord,
  dbOverride?: DatabaseSync
): Promise<void> {
  const db = await getExecutor(dbOverride);
  await db.run(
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
      status,
      internal_note,
      client_ip_hash,
      created_at,
      updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', '', ?, ?, ?)`,
    [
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
      record.createdAt,
      record.createdAt,
    ]
  );
}

/**
 * Lists inquiries filtered by optional status, service, and search query using parameterized SQL.
 */
export async function listInquiries(
  filters: InquiryFilters = {},
  dbOverride?: DatabaseSync
): Promise<StoredInquiry[]> {
  const db = await getExecutor(dbOverride);
  const clauses: string[] = [];
  const params: unknown[] = [];

  if (
    filters.status &&
    INQUIRY_STATUS_VALUES.includes(filters.status as InquiryStatus)
  ) {
    clauses.push("status = ?");
    params.push(filters.status);
  }

  if (filters.service && filters.service !== "all") {
    clauses.push("inquiry_type = ?");
    params.push(filters.service);
  }

  if (filters.search && filters.search.trim().length > 0) {
    const pattern = `%${filters.search.trim().toLowerCase()}%`;
    clauses.push(
      "(LOWER(reference_code) LIKE ? OR LOWER(full_name) LIKE ? OR LOWER(email) LIKE ? OR LOWER(details) LIKE ?)"
    );
    params.push(pattern, pattern, pattern, pattern);
  }

  const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const safeLimit = Math.min(Math.max(Number(filters.limit ?? 200), 1), 500);
  params.push(safeLimit);

  const rows = await db.all<RawInquiryRow>(
    `SELECT id, reference_code, inquiry_type, visitor_category, full_name,
            organization, phone, email, location, details, status,
            internal_note, client_ip_hash, created_at, updated_at
     FROM inquiries
     ${whereSql}
     ORDER BY created_at DESC, id DESC
     LIMIT ?`,
    params
  );

  return rows.map(mapInquiryRow);
}

/**
 * Computes live dashboard KPI counts across all stored inquiries.
 */
export async function getInquiryStats(
  dbOverride?: DatabaseSync
): Promise<InquiryStats> {
  const db = await getExecutor(dbOverride);
  const sevenDaysAgoIso = new Date(
    Date.now() - 7 * 24 * 60 * 60 * 1000
  ).toISOString();

  const row = await db.first<{
    total: number;
    new_count: number;
    in_review_count: number;
    contacted_count: number;
    closed_count: number;
    last_7_days: number;
  }>(
    `SELECT
       COUNT(*) AS total,
       COALESCE(SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END), 0) AS new_count,
       COALESCE(SUM(CASE WHEN status = 'in_review' THEN 1 ELSE 0 END), 0) AS in_review_count,
       COALESCE(SUM(CASE WHEN status = 'contacted' THEN 1 ELSE 0 END), 0) AS contacted_count,
       COALESCE(SUM(CASE WHEN status = 'closed' THEN 1 ELSE 0 END), 0) AS closed_count,
       COALESCE(SUM(CASE WHEN created_at >= ? THEN 1 ELSE 0 END), 0) AS last_7_days
     FROM inquiries`,
    [sevenDaysAgoIso]
  );

  return {
    total: Number(row?.total ?? 0),
    newCount: Number(row?.new_count ?? 0),
    inReviewCount: Number(row?.in_review_count ?? 0),
    contactedCount: Number(row?.contacted_count ?? 0),
    closedCount: Number(row?.closed_count ?? 0),
    last7Days: Number(row?.last_7_days ?? 0),
  };
}

/**
 * Fetches a single inquiry record by integer ID.
 */
export async function getInquiryById(
  id: number,
  dbOverride?: DatabaseSync
): Promise<StoredInquiry | null> {
  const db = await getExecutor(dbOverride);
  const row = await db.first<RawInquiryRow>(
    `SELECT id, reference_code, inquiry_type, visitor_category, full_name,
            organization, phone, email, location, details, status,
            internal_note, client_ip_hash, created_at, updated_at
     FROM inquiries
     WHERE id = ?`,
    [id]
  );
  return row ? mapInquiryRow(row) : null;
}

/**
 * Updates inquiry status and internal admin notes, returning the refreshed record.
 */
export async function updateInquiryById(
  id: number,
  patch: { status: InquiryStatus; internalNote: string },
  dbOverride?: DatabaseSync
): Promise<StoredInquiry | null> {
  const db = await getExecutor(dbOverride);
  const nowIso = new Date().toISOString();
  const res = await db.run(
    `UPDATE inquiries
     SET status = ?, internal_note = ?, updated_at = ?
     WHERE id = ?`,
    [patch.status, patch.internalNote, nowIso, id]
  );

  if (res.changes === 0) {
    return null;
  }

  return getInquiryById(id, dbOverride);
}

/**
 * Deletes an inquiry record by ID. Returns true when a row was deleted.
 */
export async function deleteInquiryById(
  id: number,
  dbOverride?: DatabaseSync
): Promise<boolean> {
  const db = await getExecutor(dbOverride);
  const res = await db.run("DELETE FROM inquiries WHERE id = ?", [id]);
  return res.changes > 0;
}

/**
 * Finds an admin user by normalized lowercase email.
 */
export async function findAdminByEmail(
  email: string,
  dbOverride?: DatabaseSync
): Promise<AdminUserRecord | null> {
  const db = await getExecutor(dbOverride);
  const row = await db.first<RawAdminRow>(
    `SELECT id, email, full_name, role, password_hash, created_at, updated_at
     FROM admin_users
     WHERE LOWER(email) = LOWER(?)`,
    [email]
  );
  return row ? mapAdminRow(row) : null;
}

/**
 * Finds an admin user by primary integer ID.
 */
export async function findAdminById(
  id: number,
  dbOverride?: DatabaseSync
): Promise<AdminUserRecord | null> {
  const db = await getExecutor(dbOverride);
  const row = await db.first<RawAdminRow>(
    `SELECT id, email, full_name, role, password_hash, created_at, updated_at
     FROM admin_users
     WHERE id = ?`,
    [id]
  );
  return row ? mapAdminRow(row) : null;
}

/**
 * Inserts or updates an admin user record (used for initialization and tests).
 */
export async function upsertAdminUser(
  user: {
    email: string;
    fullName: string;
    role?: string;
    passwordHash: string;
  },
  dbOverride?: DatabaseSync
): Promise<void> {
  const db = await getExecutor(dbOverride);
  const nowIso = new Date().toISOString();
  await db.run(
    `INSERT INTO admin_users (email, full_name, role, password_hash, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(email) DO UPDATE SET
       full_name = excluded.full_name,
       role = excluded.role,
       password_hash = excluded.password_hash,
       updated_at = excluded.updated_at`,
    [
      user.email.toLowerCase(),
      user.fullName,
      user.role ?? "admin",
      user.passwordHash,
      nowIso,
      nowIso,
    ]
  );
}

/**
 * Updates an admin user's bcrypt password hash cleanly.
 */
export async function updateAdminPasswordHash(
  id: number,
  newHash: string,
  dbOverride?: DatabaseSync
): Promise<void> {
  const db = await getExecutor(dbOverride);
  await db.run(
    `UPDATE admin_users
     SET password_hash = ?, updated_at = ?
     WHERE id = ?`,
    [newHash, new Date().toISOString(), id]
  );
}
