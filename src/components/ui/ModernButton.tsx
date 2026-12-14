import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ButtonVariant = "gold" | "dark" | "light" | "ghost";
type ButtonSize = "sm" | "md";

interface ModernButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  gold: "bg-gold text-obsidian hover:bg-gold-wordmark shadow-xs",
  dark: "bg-obsidian text-white hover:bg-obsidian-elevated shadow-xs",
  light:
    "bg-canvas text-ink border border-hairline-strong hover:border-gold shadow-xs",
  ghost:
    "bg-white/15 text-white border border-white/25 backdrop-blur-xs hover:bg-white/25",
};

const BADGE_CLASSES: Record<ButtonVariant, string> = {
  gold: "bg-obsidian text-gold",
  dark: "bg-gold text-obsidian",
  light: "bg-gold text-obsidian",
  ghost: "bg-gold text-obsidian",
};

export function ModernButton({
  children,
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "gold",
  size = "md",
  className = "",
}: ModernButtonProps) {
  const sizeClasses =
    size === "sm"
      ? "gap-2.5 pl-4 pr-1.5 py-1.5 text-xs"
      : "gap-3 pl-6 pr-2 py-2 text-sm";

  const badgeSize = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const iconSize = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";

  const combinedClassName = `group inline-flex items-center justify-between rounded-full font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-65 ${sizeClasses} ${VARIANT_CLASSES[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${badgeSize} ${BADGE_CLASSES[variant]}`}
        aria-hidden="true"
      >
        <ArrowUpRight className={iconSize} />
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClassName}
    >
      {content}
    </button>
  );
}
