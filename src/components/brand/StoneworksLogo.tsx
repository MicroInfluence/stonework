import React from "react";

interface DiamondProps {
  className?: string;
}

/**
 * Multi-faceted geometric diamond emblem inspired by the official Stoneworks House letterhead.
 */
export function StoneworksDiamondMark({ className = "h-10 w-10" }: DiamondProps) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Crown outer facets */}
      <polygon points="14,6 50,6 60,20 4,20" fill="#E5E7EB" />
      <polygon points="14,6 24,6 19,20 4,20" fill="#CBD5E1" />
      <polygon points="24,6 40,6 45,20 19,20" fill="#F8FAFC" />
      <polygon points="40,6 50,6 60,20 45,20" fill="#B8BDC7" />
      {/* Crown inner kite & star facets */}
      <polygon points="24,6 32,20 19,20" fill="#E2E8F0" />
      <polygon points="40,6 45,20 32,20" fill="#CBD5E1" />
      <polygon points="24,6 40,6 32,20" fill="#FFFFFF" />
      {/* Pavilion facets */}
      <polygon points="4,20 19,20 32,52" fill="#9CA3AF" />
      <polygon points="19,20 32,20 32,52" fill="#D1D5DB" />
      <polygon points="32,20 45,20 32,52" fill="#6B7280" />
      <polygon points="45,20 60,20 32,52" fill="#4B5563" />
      {/* Subtle gold highlight edge matching letterhead geometric wedge */}
      <polygon points="24,6 32,12 40,6" fill="#F2B91C" fillOpacity="0.45" />
      {/* Crisp facet lines */}
      <path
        d="M14 6H50L60 20L32 52L4 20L14 6ZM4 20H60M24 6L19 20L32 52L45 20L40 6M24 6L32 20L40 6"
        stroke="#64748B"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface CornerMotifProps {
  position?: "top-left" | "bottom-right";
  className?: string;
}

/**
 * Angular gold (#F2B91C) and stone-grey (#A3A3AC) geometric corner accent from official letterhead.
 */
export function LetterheadCornerMotif({
  position = "top-left",
  className = "",
}: CornerMotifProps) {
  if (position === "bottom-right") {
    return (
      <svg
        viewBox="0 0 260 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <polygon points="85,180 120,75 260,118 260,180" fill="#F2B91C" />
        <polygon points="185,180 235,38 260,55 260,180" fill="#A3A3AC" fillOpacity="0.88" />
        <polygon points="52,180 85,148 112,180" fill="#C98552" fillOpacity="0.35" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <polygon points="0,0 165,0 135,96 0,58" fill="#F2B91C" />
      <polygon points="0,0 92,0 44,126 0,108" fill="#A3A3AC" fillOpacity="0.9" />
      <polygon points="0,122 52,146 0,162" fill="#F2B91C" />
    </svg>
  );
}

interface BrandLockupProps {
  variant?: "light" | "dark";
  showRc?: boolean;
  compact?: boolean;
}

export function StoneworksBrandLockup({
  variant = "light",
  showRc = false,
  compact = false,
}: BrandLockupProps) {
  const line1Color = variant === "dark" ? "text-gold" : "text-gold-deep";
  const line2Color = variant === "dark" ? "text-bronze" : "text-bronze-deep";
  const rcColor = variant === "dark" ? "text-bronze" : "text-bronze-deep";

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3">
      <StoneworksDiamondMark
        className={compact ? "h-8 w-9 shrink-0" : "h-9 w-10 sm:h-10 sm:w-11 shrink-0"}
      />
      <span className="flex flex-col leading-none">
        {showRc && (
          <span
            className={`tabular-nums text-[10px] font-semibold tracking-wider uppercase ${rcColor} mb-0.5`}
          >
            RC: 1102286
          </span>
        )}
        <span
          className={`font-bold tracking-tight ${line1Color} ${
            compact ? "text-xs sm:text-sm" : "text-sm sm:text-base"
          }`}
        >
          STONEWORKS HOUSE
        </span>
        <span
          className={`font-semibold tracking-wide ${line2Color} ${
            compact ? "text-[10px] sm:text-xs" : "text-[11px] sm:text-xs"
          } mt-0.5`}
        >
          INVESTMENT LIMITED
        </span>
      </span>
    </span>
  );
}
