"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  KeyRound,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import { StoneworksBrandLockup } from "@/components/brand/StoneworksLogo";
import type { AdminSession } from "@/lib/auth";
import type {
  InquiryStats,
  InquiryStatus,
  StoredInquiry,
} from "@/lib/db";
import { INQUIRY_TYPE_OPTIONS } from "@/lib/validators/inquiry";

interface AdminDashboardProps {
  admin: AdminSession;
  initialStats: InquiryStats;
  initialInquiries: StoredInquiry[];
}

const STATUS_OPTIONS: { value: InquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "in_review", label: "In Review" },
  { value: "contacted", label: "Contacted" },
  { value: "closed", label: "Closed" },
];

const STATUS_STYLE_MAP: Record<InquiryStatus, string> = {
  new: "border-gold bg-gold-tint text-obsidian",
  in_review: "border-bronze/50 bg-bronze-tint text-bronze-deep",
  contacted: "border-obsidian bg-obsidian text-white",
  closed: "border-hairline-strong bg-surface-alt text-slate-body",
};

const SERVICE_LABEL_MAP = new Map<string, string>(
  INQUIRY_TYPE_OPTIONS.map((item) => [item.value, item.label])
);

function getServiceLabel(slug: string): string {
  return SERVICE_LABEL_MAP.get(slug) ?? slug;
}

function getStatusLabel(status: InquiryStatus): string {
  return (
    STATUS_OPTIONS.find((item) => item.value === status)?.label ?? "New"
  );
}

function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-NG", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function escapeCsvCell(value: string): string {
  const normalized = value.replace(/\r?\n/g, " ");
  const safeValue = /^[=+\-@\t\r]/.test(normalized)
    ? `'${normalized}`
    : normalized;
  return `"${safeValue.replace(/"/g, '""')}"`;
}

export function AdminDashboard({
  admin,
  initialStats,
  initialInquiries,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"inquiries" | "account">(
    "inquiries"
  );

  const [stats, setStats] = useState<InquiryStats>(initialStats);
  const [inquiries, setInquiries] = useState<StoredInquiry[]>(initialInquiries);
  const [selectedId, setSelectedId] = useState<number | null>(
    initialInquiries[0]?.id ?? null
  );

  const initialFirst = initialInquiries[0];
  const [draftStatus, setDraftStatus] = useState<InquiryStatus>(
    initialFirst?.status ?? "new"
  );
  const [draftNote, setDraftNote] = useState<string>(
    initialFirst?.internalNote ?? ""
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [serviceFilter, setServiceFilter] = useState<string>("all");

  const [loadingList, setLoadingList] = useState(false);
  const [savingUpdate, setSavingUpdate] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [actionBanner, setActionBanner] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // Account & Security state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const selectedInquiry =
    inquiries.find((item) => item.id === selectedId) ?? null;

  function selectInquiry(item: StoredInquiry | null) {
    setSelectedId(item?.id ?? null);
    setDraftStatus(item?.status ?? "new");
    setDraftNote(item?.internalNote ?? "");
    setConfirmDelete(false);
    setActionBanner(null);
    setActionError(null);
  }

  async function refreshInquiries(overrides?: {
    status?: string;
    service?: string;
    q?: string;
  }) {
    setLoadingList(true);
    setActionError(null);

    const statusVal = overrides?.status ?? statusFilter;
    const serviceVal = overrides?.service ?? serviceFilter;
    const qVal = overrides?.q ?? searchQuery;

    const params = new URLSearchParams();
    if (statusVal !== "all") params.set("status", statusVal);
    if (serviceVal !== "all") params.set("service", serviceVal);
    if (qVal.trim()) params.set("q", qVal.trim());

    try {
      const response = await fetch(
        `/api/admin/inquiries?${params.toString()}`,
        {
          cache: "no-store",
        }
      );
      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setActionError(data.error || "Unable to refresh inquiries.");
        return;
      }

      const nextList = data.inquiries as StoredInquiry[];
      setStats(data.stats as InquiryStats);
      setInquiries(nextList);

      const matched =
        nextList.find((row) => row.id === selectedId) ?? nextList[0] ?? null;
      setSelectedId(matched?.id ?? null);
      setDraftStatus(matched?.status ?? "new");
      setDraftNote(matched?.internalNote ?? "");
      setConfirmDelete(false);
    } catch {
      setActionError("Network error while refreshing inquiries.");
    } finally {
      setLoadingList(false);
    }
  }

  async function handleSaveUpdate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedInquiry) return;

    setSavingUpdate(true);
    setActionBanner(null);
    setActionError(null);

    try {
      const response = await fetch(
        `/api/admin/inquiries/${selectedInquiry.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: draftStatus,
            internalNote: draftNote,
          }),
        }
      );

      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setActionError(data.error || "Unable to save inquiry update.");
        return;
      }

      const updated = data.inquiry as StoredInquiry;
      setInquiries((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
      setDraftStatus(updated.status);
      setDraftNote(updated.internalNote);
      setActionBanner(`Saved update for ${updated.referenceCode}.`);
      await refreshInquiries();
    } catch {
      setActionError("Network error while saving inquiry update.");
    } finally {
      setSavingUpdate(false);
    }
  }

  async function handleDeleteSelected() {
    if (!selectedInquiry) return;
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }

    setDeleting(true);
    setActionBanner(null);
    setActionError(null);

    try {
      const response = await fetch(
        `/api/admin/inquiries/${selectedInquiry.id}`,
        {
          method: "DELETE",
        }
      );

      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setActionError(data.error || "Unable to delete inquiry.");
        return;
      }

      const deletedRef = selectedInquiry.referenceCode;
      setConfirmDelete(false);
      await refreshInquiries();
      setActionBanner(`Removed ${deletedRef} from inquiries.`);
    } catch {
      setActionError("Network error while deleting inquiry.");
    } finally {
      setDeleting(false);
    }
  }

  function handleExportCsv() {
    if (inquiries.length === 0) return;

    const headers = [
      "Reference Code",
      "Status",
      "Service",
      "Full Name",
      "Phone",
      "Email",
      "Message",
      "Internal Note",
      "Submitted At",
    ];
    const rows = inquiries.map((item) => [
      item.referenceCode,
      getStatusLabel(item.status),
      getServiceLabel(item.inquiryType),
      item.fullName,
      item.phone,
      item.email,
      item.details,
      item.internalNote,
      item.createdAt,
    ]);

    const csvText = [headers, ...rows]
      .map((line) => line.map(escapeCsvCell).join(","))
      .join("\r\n");

    const blob = new Blob([csvText], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `stoneworks-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  async function handlePasswordSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPasswordMessage(null);
    setPasswordError(null);

    if (!currentPassword) {
      setPasswordError("Please enter your current password.");
      return;
    }
    if (newPassword.length < 10) {
      setPasswordError("New password must be at least 10 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    setUpdatingPassword(true);
    try {
      const response = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });

      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setPasswordError(data.error || "Unable to update password.");
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordMessage("Password updated successfully.");
    } catch {
      setPasswordError("Network error while updating password.");
    } finally {
      setUpdatingPassword(false);
    }
  }

  async function handleSignOut() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-surface text-ink">
      {/* Top Obsidian Admin Header */}
      <header className="border-b-4 border-gold bg-obsidian text-white">
        <div className="container-site flex flex-wrap items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-5">
            <StoneworksBrandLockup variant="dark" showRc={false} compact />
            <div className="hidden border-l border-white/15 pl-5 sm:block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                Admin Console
              </p>
              <p className="text-xs text-gray-300">
                Client Inquiry &amp; D1 Workspace
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex rounded-lg border border-white/15 bg-obsidian-elevated p-1">
              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === "inquiries"
                    ? "bg-gold text-obsidian"
                    : "text-gray-200 hover:text-white"
                }`}
              >
                Inquiries
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("account")}
                className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === "account"
                    ? "bg-gold text-obsidian"
                    : "text-gray-200 hover:text-white"
                }`}
              >
                Account &amp; Security
              </button>
            </div>

            <Link
              href="/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-gold/60 px-3.5 py-2 text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-obsidian"
            >
              Open Contact Form
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <Link
              href="/"
              className="hidden rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-gray-200 transition-colors hover:border-white/40 hover:text-white sm:inline-flex"
            >
              Live Website
            </Link>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-gray-200 transition-colors hover:border-white/40 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="container-site space-y-8 py-8 lg:py-10">
        {activeTab === "inquiries" ? (
          <>
            {/* KPI Summary Row */}
            <section
              aria-label="Inquiry Metrics"
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              <div className="rounded-2xl bg-obsidian p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Total Inquiries
                </p>
                <p className="mt-2 tabular-nums text-4xl font-bold text-gold">
                  {stats.total}
                </p>
                <p className="mt-1 text-xs text-gray-300">
                  Stored in Cloudflare D1
                </p>
              </div>

              <div className="rounded-2xl border border-hairline bg-canvas p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-bronze-deep">
                  New Inquiries
                </p>
                <p className="mt-2 tabular-nums text-4xl font-bold text-ink">
                  {stats.newCount}
                </p>
                <p className="mt-1 text-xs text-slate-body">
                  Awaiting first response
                </p>
              </div>

              <div className="rounded-2xl border border-hairline bg-canvas p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-bronze-deep">
                  Active Follow-Up
                </p>
                <p className="mt-2 tabular-nums text-4xl font-bold text-ink">
                  {stats.inReviewCount + stats.contactedCount}
                </p>
                <p className="mt-1 text-xs text-slate-body">
                  In review ({stats.inReviewCount}) &amp; contacted (
                  {stats.contactedCount})
                </p>
              </div>

              <div className="rounded-2xl border border-hairline bg-canvas p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-bronze-deep">
                  Last 7 Days
                </p>
                <p className="mt-2 tabular-nums text-4xl font-bold text-ink">
                  {stats.last7Days}
                </p>
                <p className="mt-1 text-xs text-slate-body">
                  Closed total: {stats.closedCount}
                </p>
              </div>
            </section>

            {/* Filter & Action Toolbar */}
            <section className="rounded-2xl border border-hairline bg-canvas p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { value: "all", label: "All" },
                    ...STATUS_OPTIONS,
                  ].map((tab) => (
                    <button
                      key={tab.value}
                      type="button"
                      onClick={() => {
                        setStatusFilter(tab.value);
                        void refreshInquiries({ status: tab.value });
                      }}
                      className={`cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        statusFilter === tab.value
                          ? "border-obsidian bg-obsidian text-gold"
                          : "border-hairline bg-surface text-slate-body hover:text-ink"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void refreshInquiries();
                    }}
                    className="relative"
                  >
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-muted" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search ref, name, email..."
                      className="w-56 rounded-lg border border-hairline-strong bg-canvas py-2 pr-3 pl-9 text-xs text-ink placeholder:text-slate-muted focus:border-obsidian focus:outline-none"
                    />
                  </form>

                  <select
                    aria-label="Filter by service category"
                    value={serviceFilter}
                    onChange={(e) => {
                      const next = e.target.value;
                      setServiceFilter(next);
                      void refreshInquiries({ service: next });
                    }}
                    className="rounded-lg border border-hairline-strong bg-canvas px-3 py-2 text-xs font-medium text-ink focus:border-obsidian focus:outline-none"
                  >
                    <option value="all">All 7 Services</option>
                    {INQUIRY_TYPE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => void refreshInquiries()}
                    disabled={loadingList}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-hairline-strong bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-obsidian disabled:opacity-60"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${loadingList ? "animate-spin" : ""}`}
                    />
                    Refresh
                  </button>

                  <button
                    type="button"
                    onClick={handleExportCsv}
                    disabled={inquiries.length === 0}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-obsidian disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </button>
                </div>
              </div>
            </section>

            {/* Feedback Banners */}
            {actionBanner && (
              <div className="flex items-center gap-2 rounded-xl border border-green-300 bg-green-50 px-4 py-3 text-sm font-medium text-success">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{actionBanner}</span>
              </div>
            )}
            {actionError && (
              <div className="rounded-xl border border-error/30 bg-red-50 px-4 py-3 text-sm font-medium text-error">
                {actionError}
              </div>
            )}

            {/* Split Inquiry Inbox & Detail Inspector */}
            <section className="grid gap-6 xl:grid-cols-12 xl:items-start">
              {/* Left: Inquiry Queue */}
              <div className="overflow-hidden rounded-2xl border border-hairline bg-canvas xl:col-span-7">
                <div className="flex items-center justify-between border-b border-hairline bg-surface px-5 py-3.5">
                  <h2 className="text-sm font-bold text-ink">
                    Inquiry Inbox ({inquiries.length})
                  </h2>
                  <span className="text-xs text-slate-muted">
                    Newest first
                  </span>
                </div>

                {inquiries.length === 0 ? (
                  <div className="space-y-4 p-10 text-center">
                    <p className="text-base font-semibold text-ink">
                      No matching inquiries yet
                    </p>
                    <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-body">
                      Submit a live test message through the Contact Us page and
                      click Refresh to see it saved directly in Cloudflare D1.
                    </p>
                    <div>
                      <Link
                        href="/contact"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-obsidian hover:bg-gold-wordmark"
                      >
                        Submit Test Inquiry
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <ul className="max-h-[640px] divide-y divide-hairline overflow-y-auto">
                    {inquiries.map((item) => {
                      const isSelected = item.id === selectedInquiry?.id;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => selectInquiry(item)}
                            className={`block w-full cursor-pointer px-5 py-4 text-left transition-colors ${
                              isSelected
                                ? "border-l-4 border-l-gold bg-surface"
                                : "hover:bg-surface/60"
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="tabular-nums text-xs font-bold text-bronze-deep">
                                {item.referenceCode}
                              </span>
                              <span
                                className={`rounded border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider ${STATUS_STYLE_MAP[item.status]}`}
                              >
                                {getStatusLabel(item.status)}
                              </span>
                            </div>

                            <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                              <p className="text-sm font-bold text-ink">
                                {item.fullName}
                              </p>
                              <span className="tabular-nums text-xs text-slate-muted">
                                {formatDateTime(item.createdAt)}
                              </span>
                            </div>

                            <p className="mt-0.5 text-xs font-semibold text-slate-body">
                              {getServiceLabel(item.inquiryType)}
                            </p>

                            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-muted">
                              {item.details}
                            </p>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Right: Selected Inquiry Inspector */}
              <div className="rounded-2xl border border-hairline bg-canvas p-6 xl:col-span-5">
                {selectedInquiry ? (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-4">
                      <div>
                        <p className="tabular-nums text-xs font-bold uppercase tracking-wider text-bronze-deep">
                          {selectedInquiry.referenceCode}
                        </p>
                        <h3 className="mt-1 text-xl font-bold text-ink">
                          {selectedInquiry.fullName}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-slate-body">
                          {getServiceLabel(selectedInquiry.inquiryType)}
                        </p>
                      </div>

                      <span
                        className={`rounded border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${STATUS_STYLE_MAP[selectedInquiry.status]}`}
                      >
                        {getStatusLabel(selectedInquiry.status)}
                      </span>
                    </div>

                    {/* Contact Details */}
                    <div className="space-y-2 rounded-xl bg-surface p-4 text-xs">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-slate-muted">Email</span>
                        <a
                          href={`mailto:${selectedInquiry.email}`}
                          className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-bronze-deep hover:underline"
                        >
                          <Mail className="h-3.5 w-3.5 text-bronze-deep" />
                          {selectedInquiry.email}
                        </a>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <span className="text-slate-muted">Phone</span>
                        {selectedInquiry.phone ? (
                          <a
                            href={`tel:${selectedInquiry.phone.replace(/\s+/g, "")}`}
                            className="inline-flex items-center gap-1.5 tabular-nums font-semibold text-ink hover:text-bronze-deep hover:underline"
                          >
                            <Phone className="h-3.5 w-3.5 text-bronze-deep" />
                            {selectedInquiry.phone}
                          </a>
                        ) : (
                          <span className="text-slate-muted">Not provided</span>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <span className="text-slate-muted">Submitted</span>
                        <span className="tabular-nums font-medium text-slate-body">
                          {formatDateTime(selectedInquiry.createdAt)}
                        </span>
                      </div>
                    </div>

                    {/* Full Message */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-bronze-deep">
                        Client Message
                      </p>
                      <div className="mt-2 rounded-xl border border-hairline bg-canvas p-4 text-sm leading-relaxed whitespace-pre-wrap text-ink">
                        {selectedInquiry.details}
                      </div>
                    </div>

                    {/* Workflow Status & Notes Form */}
                    <form
                      onSubmit={handleSaveUpdate}
                      className="space-y-4 border-t border-hairline pt-5"
                    >
                      <div>
                        <label
                          htmlFor="status-select"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-body"
                        >
                          Follow-Up Status
                        </label>
                        <select
                          id="status-select"
                          value={draftStatus}
                          onChange={(e) =>
                            setDraftStatus(e.target.value as InquiryStatus)
                          }
                          className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm font-medium text-ink focus:border-obsidian focus:outline-none"
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="internal-note"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-body"
                        >
                          Internal Desk Notes
                        </label>
                        <textarea
                          id="internal-note"
                          rows={3}
                          maxLength={1000}
                          value={draftNote}
                          onChange={(e) => setDraftNote(e.target.value)}
                          placeholder="Add internal review notes, assigned staff, or follow-up dates..."
                          className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-muted focus:border-obsidian focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <button
                          type="submit"
                          disabled={savingUpdate}
                          className="cursor-pointer rounded-lg bg-obsidian px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-gold transition-colors hover:bg-obsidian-elevated disabled:opacity-60"
                        >
                          {savingUpdate ? "Saving..." : "Save Update"}
                        </button>

                        <button
                          type="button"
                          onClick={() => void handleDeleteSelected()}
                          disabled={deleting}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors disabled:opacity-60 ${
                            confirmDelete
                              ? "border-error bg-error text-white"
                              : "border-hairline-strong text-slate-body hover:border-error hover:text-error"
                          }`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          {deleting
                            ? "Deleting..."
                            : confirmDelete
                              ? "Confirm Delete"
                              : "Delete Record"}
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="py-12 text-center text-sm text-slate-muted">
                    Select an inquiry from the inbox to inspect details, update
                    its status, or record internal follow-up notes.
                  </div>
                )}
              </div>
            </section>
          </>
        ) : (
          /* Account & Security Tab */
          <section className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-hairline bg-canvas p-7 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">
                Signed-In Operator
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-ink">
                {admin.name}
              </h2>
              <div className="mt-5 space-y-3 border-t border-hairline pt-4 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-muted">Email</span>
                  <span className="font-semibold text-ink">{admin.email}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-muted">Role</span>
                  <span className="font-semibold uppercase text-bronze-deep">
                    {admin.role}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-muted">Database Engine</span>
                  <span className="font-semibold text-ink">Cloudflare D1</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-hairline bg-canvas p-7 lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <KeyRound className="h-5 w-5 text-bronze-deep" />
                <h2 className="text-xl font-bold text-ink">Change Password</h2>
              </div>
              <p className="mt-1 text-sm text-slate-body">
                Use a strong passphrase of at least 10 characters. Updating your
                password takes effect immediately on the next sign-in.
              </p>

              <form
                onSubmit={handlePasswordSubmit}
                className="mt-6 space-y-4 max-w-md"
              >
                {passwordMessage && (
                  <div className="flex items-center gap-2 rounded-lg border border-green-300 bg-green-50 p-3 text-sm font-medium text-success">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{passwordMessage}</span>
                  </div>
                )}
                {passwordError && (
                  <div className="rounded-lg border border-error/30 bg-red-50 p-3 text-sm font-medium text-error">
                    {passwordError}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="current-password"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Current Password
                  </label>
                  <input
                    id="current-password"
                    type="password"
                    required
                    maxLength={128}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full rounded-lg border border-hairline-strong bg-canvas px-4 py-2.5 text-sm text-ink focus:border-obsidian focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-password"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    New Password
                  </label>
                  <input
                    id="new-password"
                    type="password"
                    required
                    minLength={10}
                    maxLength={128}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full rounded-lg border border-hairline-strong bg-canvas px-4 py-2.5 text-sm text-ink focus:border-obsidian focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="confirm-password"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Confirm New Password
                  </label>
                  <input
                    id="confirm-password"
                    type="password"
                    required
                    minLength={10}
                    maxLength={128}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-lg border border-hairline-strong bg-canvas px-4 py-2.5 text-sm text-ink focus:border-obsidian focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={updatingPassword}
                  className="cursor-pointer rounded-lg bg-obsidian px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-gold transition-colors hover:bg-obsidian-elevated disabled:opacity-60"
                >
                  {updatingPassword ? "Updating..." : "Update Password"}
                </button>
              </form>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
