"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { AlertCircle, CheckCircle2, Clock, Radio } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { InterviewStatus, User } from "@/lib/type";

/* ── Reference primitives ────────────────────────────────────────────── */

export function BrandMark({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dim =
    size === "sm"
      ? "h-7 w-7 rounded-lg"
      : size === "lg"
        ? "h-10 w-10 rounded-xl"
        : "h-8 w-8 rounded-[10px]";
  const stroke = size === "sm" ? 14 : size === "lg" ? 19 : 16;
  return (
    <span
      className={`${dim} inline-flex shrink-0 items-center justify-center bg-[#0071E3] text-white shadow-[0_1px_3px_rgba(0,113,227,0.32)] dark:bg-[#0A84FF] dark:shadow-[0_1px_6px_rgba(10,132,255,0.4)]`}
      aria-hidden="true"
    >
      <svg
        width={stroke}
        height={stroke}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="8 7 3 12 8 17" />
        <polyline points="16 7 21 12 16 17" />
        <line x1="13.5" y1="5" x2="10.5" y2="19" />
      </svg>
    </span>
  );
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function UserAvatar({
  user,
  name,
  avatarUrl,
  size = "md",
}: {
  user?: User;
  name?: string;
  avatarUrl?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
}) {
  const displayName =
    name ??
    user?.displayName ??
    user?.display_name ??
    user?.email ??
    "User";
  const src =
    avatarUrl ??
    user?.avatarUrl ??
    user?.avatar_url ??
    undefined;
  const dims: Record<typeof size, string> = {
    xs: "h-6 w-6 text-[11px] rounded-full",
    sm: "h-8 w-8 text-xs rounded-full",
    md: "h-9 w-9 text-xs rounded-full",
    lg: "h-12 w-12 text-sm rounded-2xl",
    xl: "h-20 w-20 text-2xl rounded-[20px]",
  };

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={displayName}
        referrerPolicy="no-referrer"
        className={`${dims[size]} shrink-0 object-cover ring-1 ring-black/[0.08] dark:ring-white/[0.12]`}
      />
    );
  }

  return (
    <span
      className={`${dims[size]} inline-flex shrink-0 items-center justify-center bg-[#1D1D1F] font-semibold tracking-tight text-white dark:bg-[#2C2C2E] dark:text-[#F5F5F7] dark:ring-1 dark:ring-white/[0.12]`}
      aria-label={displayName}
    >
      {initials(displayName)}
    </span>
  );
}

const STATUS_LABEL: Record<InterviewStatus, string> = {
  scheduled: "Scheduled",
  in_progress: "In Progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

/** Unboxed semantic status label with explicit icon + text (never color-only). */
export function StatusText({ status }: { status: InterviewStatus }) {
  if (status === "in_progress") {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-medium text-[#0066CC] dark:text-[#409CFF]">
        <Radio className="h-3.5 w-3.5 shrink-0" />
        {STATUS_LABEL[status] ?? status}
      </span>
    );
  }
  if (status === "completed") {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-medium text-[#15803D] dark:text-[#30D158]">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        {STATUS_LABEL[status] ?? status}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-medium text-[#5B5B61] dark:text-[#A1A1A6]">
      <Clock className="h-3.5 w-3.5 shrink-0" />
      {STATUS_LABEL[status] ?? status}
    </span>
  );
}

export function PrimaryButton({
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0071E3] px-4 py-2.5 text-[14px] font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#0066CC] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-black/[0.1] bg-white px-4 py-2.5 text-[14px] font-medium text-[#1D1D1F] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F2F2F7] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 dark:border-white/[0.12] dark:bg-[#2C2C2E] dark:text-[#F5F5F7] dark:hover:bg-[#3A3A3C] ${className}`}
    >
      {children}
    </button>
  );
}

function renderIcon(icon: ReactNode | LucideIcon, className = "h-5 w-5") {
  if (typeof icon === "function") {
    const Icon = icon as LucideIcon;
    return <Icon className={className} />;
  }
  return icon;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode | LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-black/[0.04] text-[#6E6E73] dark:bg-white/[0.06] dark:text-[#A1A1A6]">
        {renderIcon(icon)}
      </div>
      <h3 className="text-[16px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
        {title}
      </h3>
      <p className="mt-1.5 max-w-sm text-[14px] leading-relaxed text-[#5B5B61] dark:text-[#A1A1A6]">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

/* ── Existing shared UI (restyled to the same language) ──────────────── */

export function PageHeader({
  eyebrow,
  crumb,
  title,
  description,
  actions,
}: {
  eyebrow?: { label: string; tone?: "active" | "success" | "warn" | "danger" };
  crumb?: string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  const tone =
    eyebrow?.tone === "success"
      ? "chip-success"
      : eyebrow?.tone === "warn"
        ? "chip-warn"
        : eyebrow?.tone === "danger"
          ? "chip-danger"
          : "chip-active";

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          {eyebrow && <span className={`chip ${tone}`}>{eyebrow.label}</span>}
          {crumb && <span className="metric text-xs">{crumb}</span>}
        </div>
        <h1 className="page-title mt-2">{title}</h1>
        {description && <p className="muted mt-1.5 max-w-2xl">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </motion.div>
  );
}

export function Banner({
  tone = "error",
  children,
}: {
  tone?: "error" | "success" | "info";
  children: ReactNode;
}) {
  const map = {
    error: {
      box: "border-[#DC2626]/30 bg-[#DC2626]/[0.08] text-[#DC2626] dark:border-[#FF453A]/30 dark:bg-[#FF453A]/[0.14] dark:text-[#FF453A]",
      Icon: AlertCircle,
    },
    success: {
      box: "border-[#15803D]/30 bg-[#16A34A]/[0.1] text-[#15803D] dark:border-[#30D158]/30 dark:bg-[#30D158]/[0.14] dark:text-[#30D158]",
      Icon: CheckCircle2,
    },
    info: {
      box: "border-[#0066CC]/30 bg-[#0071E3]/[0.1] text-[#0066CC] dark:border-[#409CFF]/30 dark:bg-[#0A84FF]/[0.18] dark:text-[#409CFF]",
      Icon: AlertCircle,
    },
  }[tone];

  const Icon = map.Icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-start gap-2 border p-4 font-mono text-xs ${map.box}`}
    >
      <Icon className="mt-px h-4 w-4 shrink-0" />
      <span className="min-w-0 break-words">{children}</span>
    </motion.div>
  );
}

export function IconTile({
  icon: Icon,
  tone = "accent",
  size = "md",
}: {
  icon: LucideIcon;
  tone?: "accent" | "success" | "danger" | "warn" | "muted" | "invert";
  size?: "sm" | "md" | "lg";
}) {
  const toneMap = {
    accent: "bg-[#0071E3]/[0.08] text-[#0066CC] dark:bg-[#0A84FF]/[0.15] dark:text-[#409CFF]",
    success: "bg-[#16A34A]/[0.10] text-[#15803D] dark:bg-[#30D158]/[0.14] dark:text-[#30D158]",
    danger: "bg-[#DC2626]/[0.08] text-[#DC2626] dark:bg-[#FF453A]/[0.14] dark:text-[#FF453A]",
    warn: "bg-[#FF9500]/[0.1] text-[#9a5b00] dark:bg-[#FFD60A]/[0.14] dark:text-[#FFD60A]",
    muted: "bg-black/[0.05] text-[#6E6E73] dark:bg-white/[0.08] dark:text-[#A1A1A6]",
    invert: "bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]",
  }[tone];

  const sizeMap = { sm: "h-8 w-8", md: "h-9 w-9", lg: "h-11 w-11" }[size];
  const iconSize = size === "lg" ? "h-5 w-5" : "h-4 w-4";

  return (
    <span className={`grid shrink-0 place-items-center rounded-xl ${toneMap} ${sizeMap}`}>
      <Icon className={iconSize} />
    </span>
  );
}

export function StatTile({
  label,
  value,
  icon,
  hint,
  tone = "accent",
}: {
  label: string;
  value: ReactNode;
  icon?: LucideIcon;
  hint?: ReactNode;
  tone?: "accent" | "success" | "danger" | "warn" | "muted" | "invert";
}) {
  return (
    <div className="apple-card flex flex-col justify-between rounded-2xl p-5 transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px]">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium text-[#5B5B61] dark:text-[#A1A1A6]">
          {label}
        </span>
        {icon && <IconTile icon={icon} tone={tone} size="sm" />}
      </div>
      <div className="mt-4">
        <div className="tabular-nums text-[32px] font-semibold leading-none tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7]">
          {value}
        </div>
        {hint && <p className="mt-2 text-[12px] text-[#6E6E73] dark:text-[#8E8E93]">{hint}</p>}
      </div>
    </div>
  );
}

export function SkeletonRows({ rows = 3, className = "" }: { rows?: number; className?: string }) {
  return (
    <div className={`divide-y divide-black/[0.06] dark:divide-white/[0.07] ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 p-5">
          <div className="skeleton h-9 w-9 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-3 w-1/3" />
            <div className="skeleton h-2.5 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SectionCard({
  title,
  description,
  icon,
  action,
  children,
  bodyClassName = "",
  className = "",
}: {
  title: ReactNode;
  description?: ReactNode;
  icon?: LucideIcon;
  action?: ReactNode;
  children: ReactNode;
  bodyClassName?: string;
  className?: string;
}) {
  return (
    <section className={`apple-card overflow-hidden rounded-2xl ${className}`}>
      <div className="flex flex-col gap-3 border-b border-black/[0.07] px-6 py-5 sm:flex-row sm:items-center sm:justify-between dark:border-white/[0.09]">
        <div className="min-w-0">
          <h2 className="section-title flex items-center gap-2">
            {icon && <IconTile icon={icon} tone="accent" size="sm" />}
            {title}
          </h2>
          {description && (
            <p className="mt-0.5 text-[13px] text-[#5B5B61] dark:text-[#A1A1A6]">
              {description}
            </p>
          )}
        </div>
        {action}
      </div>
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}
