"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import type { Role } from "@/lib/type";
import {
  LayoutDashboard,
  Video,
  CalendarPlus,
  Bell,
  Search,
  ShieldAlert,
  BarChart3,
  FileText,
  Code2,
} from "lucide-react";

export default function Sidebar({ role }: { role: Role }) {
  const path = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Interviews", href: "/interviews", icon: Video },
    { label: "Schedule", href: "/schedule", icon: CalendarPlus },
    { label: "Notifications", href: "/notifications", icon: Bell },
    { label: "Search", href: "/search", icon: Search },
  ];

  const adminItems = [
    { label: "Admin Console", href: "/admin", icon: ShieldAlert },
    { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    { label: "Audit Logs", href: "/admin/audit", icon: FileText },
  ];

  const items = [...navItems, ...(role === "admin" ? adminItems : [])];

  return (
    <aside className="hidden w-[260px] shrink-0 border-r border-line bg-surface/60 backdrop-blur-xl lg:block">
      <div className="sticky top-0 flex h-screen flex-col">
        <div className="flex h-16 items-center gap-2.5 border-b border-line px-6">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white shadow-[0_6px_18px_rgba(0,113,227,0.25)]">
            <Code2 className="h-[18px] w-[18px]" />
          </span>
          <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">
            InterviewOS
          </span>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          <p className="px-3 pb-2 pt-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-tertiary">
            Workspace
          </p>
          {items.map((item) => {
            const Icon = item.icon;
            const isActive =
              path === item.href ||
              (item.href !== "/dashboard" && path.startsWith(item.href + "/"));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "text-ink"
                    : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebarActive"
                    className="absolute inset-0 -z-10 rounded-xl border border-accent/15 bg-accent-soft"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon className={`h-4 w-4 ${isActive ? "text-accent" : "text-ink-tertiary"}`} />
                <span>{item.label}</span>
                {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-accent" />}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-line p-4">
          <div className="rounded-2xl border border-line bg-surface p-4 shadow-soft">
            <div className="flex items-center gap-2 text-xs font-medium text-ink">
              <span className="h-2 w-2 rounded-full bg-success shadow-[0_0_0_3px_var(--success-soft)]" />
              System ready
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-ink-tertiary">
              Video, editor, and realtime sync are available.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
