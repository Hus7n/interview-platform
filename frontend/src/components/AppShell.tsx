"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  CalendarPlus,
  ChevronDown,
  FileText,
  LayoutGrid,
  LogOut,
  Menu,
  Moon,
  Search,
  ShieldAlert,
  Sun,
  User as UserIcon,
  Video,
  X,
} from "lucide-react";
import type { Role } from "@/lib/type";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "./ThemeProvider";
import { BrandMark, UserAvatar } from "./ui";
import CommandPalette from "./CommandPalette";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/interviews", label: "Interviews", icon: Video },
  { href: "/schedule", label: "Schedule", icon: CalendarPlus },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/search", label: "Search", icon: Search },
];

const ADMIN_ITEMS = [
  { href: "/admin", label: "Admin Console", icon: ShieldAlert },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/audit", label: "Audit Logs", icon: FileText },
];

function viewLabel(path: string) {
  if (path.startsWith("/dashboard")) return "Dashboard";
  if (path.startsWith("/interviews")) return "Interviews";
  if (path.startsWith("/interview/")) return "Live Room";
  if (path.startsWith("/schedule")) return "Schedule";
  if (path.startsWith("/notifications")) return "Notifications";
  if (path.startsWith("/search")) return "Search";
  if (path.startsWith("/profile")) return "Account Profile";
  if (path.startsWith("/feedback")) return "Scorecard";
  if (path.startsWith("/admin/analytics")) return "Analytics";
  if (path.startsWith("/admin/audit")) return "Audit Logs";
  if (path.startsWith("/admin")) return "Admin Console";
  return "Workspace";
}

export default function AppShell({
  children,
  role,
}: {
  children: React.ReactNode;
  role: Role;
}) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user) {
      api<{ data: { unreadCount: number } }>("/api/notifications/unread-count")
        .then((r) => setUnread(r.data.unreadCount))
        .catch(() => {});
    }
  }, [user]);

  useEffect(() => {
    setMenuOpen(false);
    setMobileNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const items = role === "admin" ? [...NAV_ITEMS, ...ADMIN_ITEMS] : NAV_ITEMS;
  const name = user?.displayName ?? user?.display_name ?? user?.email ?? "User";
  const userNameLabel =
    user?.displayName ?? user?.display_name ?? "User";

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] transition-colors duration-200 dark:bg-[#000000] dark:text-[#F5F5F7]">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[244px] flex-col border-r border-black/[0.08] bg-[#FBFBFD]/90 backdrop-blur-xl lg:flex dark:border-white/[0.09] dark:bg-[#141416]/90">
        <div className="flex h-16 items-center px-5">
          <Link href="/dashboard" className="flex cursor-pointer items-center gap-2.5 whitespace-nowrap text-left">
            <BrandMark size="md" />
            <span className="text-[16px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
              InterviewOS
            </span>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Workspace navigation">
          <div className="px-3 pb-2 text-[11px] font-medium text-[#6E6E73] dark:text-[#8E8E93]">
            Workspace
          </div>
          {items.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href + "/")) ||
              (item.href === "/interviews" && pathname.startsWith("/feedback"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-[14px] font-medium transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.99] ${
                  isActive
                    ? "bg-[#0071E3]/[0.10] text-[#0066CC] dark:bg-[#0A84FF]/[0.18] dark:text-[#409CFF]"
                    : "text-[#424245] hover:bg-black/[0.045] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:bg-white/[0.06] dark:hover:text-[#F5F5F7]"
                }`}
              >
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                      isActive
                        ? "text-[#0066CC] dark:text-[#409CFF]"
                        : "text-[#6E6E73] group-hover:text-[#1D1D1F] dark:text-[#8E8E93] dark:group-hover:text-[#F5F5F7]"
                    }`}
                  />
                  {item.label}
                </span>
                {item.href === "/notifications" && unread > 0 && (
                  <span className="tabular-nums text-[12px] font-semibold text-[#0066CC] dark:text-[#409CFF]">
                    {unread}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-black/[0.07] p-3 dark:border-white/[0.08]">
          <div
            className="grid grid-cols-2 gap-1 rounded-xl bg-black/[0.045] p-1 dark:bg-white/[0.07]"
            role="group"
            aria-label="Appearance mode"
          >
            <button
              onClick={() => theme === "dark" && toggleTheme()}
              className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[12px] font-medium transition-all duration-150 ${
                theme === "light"
                  ? "bg-white text-[#1D1D1F] shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                  : "text-[#A1A1A6] hover:text-[#F5F5F7]"
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              Light
            </button>
            <button
              onClick={() => theme === "light" && toggleTheme()}
              className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[12px] font-medium transition-all duration-150 ${
                theme === "dark"
                  ? "bg-[#2C2C2E] text-[#F5F5F7] shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
                  : "text-[#5B5B61] hover:text-[#1D1D1F]"
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
              Dark
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        >
          <aside
            className="flex h-full w-72 flex-col bg-[#FBFBFD] shadow-2xl dark:bg-[#141416]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-16 items-center justify-between border-b border-black/[0.06] px-5 dark:border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <BrandMark size="md" />
                <span className="text-[16px] font-semibold tracking-tight">InterviewOS</span>
              </div>
              <button
                onClick={() => setMobileNavOpen(false)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#5B5B61] hover:bg-black/[0.06] dark:text-[#A1A1A6] dark:hover:bg-white/[0.08]"
                aria-label="Close navigation"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto p-3">
              {items.map((item) => {
                const Icon = item.icon;
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/dashboard" && pathname.startsWith(item.href + "/"));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileNavOpen(false)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-3 text-[15px] font-medium ${
                      isActive
                        ? "bg-[#0071E3]/[0.10] text-[#0066CC] dark:bg-[#0A84FF]/[0.18] dark:text-[#409CFF]"
                        : "text-[#424245] dark:text-[#A1A1A6]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-[18px] w-[18px]" />
                      {item.label}
                    </span>
                    {item.href === "/notifications" && unread > 0 && (
                      <span className="tabular-nums text-[12px] font-semibold text-[#0066CC] dark:text-[#409CFF]">
                        {unread}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-black/[0.07] p-3 dark:border-white/[0.08]">
              <button
                onClick={toggleTheme}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-black/[0.08] bg-white px-4 py-2.5 text-[14px] font-medium text-[#1D1D1F] dark:border-white/[0.1] dark:bg-[#2C2C2E] dark:text-[#F5F5F7]"
              >
                {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                Switch to {theme === "light" ? "Dark" : "Light"} Mode
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="lg:pl-[244px]">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-black/[0.07] bg-[#F5F5F7]/80 px-4 backdrop-blur-xl sm:px-6 lg:px-8 dark:border-white/[0.09] dark:bg-[#000000]/75">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#1D1D1F] hover:bg-black/[0.06] lg:hidden dark:text-[#F5F5F7] dark:hover:bg-white/[0.08]"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="hidden items-center gap-2 text-[13px] sm:flex">
              <span className="text-[#6E6E73] dark:text-[#8E8E93]">Workspace</span>
              <span className="text-[#A1A1A6] dark:text-[#636366]" aria-hidden="true">
                /
              </span>
              <span className="whitespace-nowrap font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                {viewLabel(pathname)}
              </span>
            </div>

            <button
              onClick={() => setPaletteOpen(true)}
              className="ml-0 flex h-9 w-full min-w-[160px] max-w-[280px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-black/[0.08] bg-white/90 px-3 text-[13px] text-[#6E6E73] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-150 hover:border-black/[0.14] hover:text-[#1D1D1F] sm:ml-4 dark:border-white/[0.1] dark:bg-[#1C1C1E]/90 dark:text-[#A1A1A6] dark:hover:border-white/[0.18] dark:hover:text-[#F5F5F7]"
              aria-label="Open workspace search"
            >
              <span className="flex items-center gap-2 truncate">
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Search workspace…</span>
              </span>
              <kbd className="hidden shrink-0 rounded-md border border-black/[0.08] bg-[#F5F5F7] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#5B5B61] sm:inline-block dark:border-white/[0.12] dark:bg-[#2C2C2E] dark:text-[#A1A1A6]">
                ⌘K
              </kbd>
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-black/[0.08] bg-white text-[#424245] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-150 hover:bg-[#F2F2F7] active:scale-[0.95] lg:hidden dark:border-white/[0.1] dark:bg-[#1C1C1E] dark:text-[#F5F5F7] dark:hover:bg-[#2C2C2E]"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <Link
              href="/notifications"
              className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-black/[0.08] bg-white text-[#424245] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-150 hover:bg-[#F2F2F7] active:scale-[0.95] dark:border-white/[0.1] dark:bg-[#1C1C1E] dark:text-[#F5F5F7] dark:hover:bg-[#2C2C2E]"
              aria-label={`Notifications${unread > 0 ? `, ${unread} unread` : ""}`}
            >
              <Bell className="h-4 w-4" />
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0071E3] px-1 tabular-nums text-[10px] font-semibold text-white dark:bg-[#0A84FF]">
                  {unread > 99 ? "99+" : unread}
                </span>
              )}
            </Link>

            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((o) => !o)}
                className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-black/[0.08] bg-white py-1.5 pl-1.5 pr-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-150 hover:bg-[#F2F2F7] active:scale-[0.98] dark:border-white/[0.1] dark:bg-[#1C1C1E] dark:hover:bg-[#2C2C2E]"
                aria-expanded={menuOpen}
                aria-haspopup="menu"
              >
                <UserAvatar user={user ?? undefined} name={name} size="sm" />
                <span className="hidden text-left leading-tight sm:block">
                  <span className="block max-w-[120px] truncate text-[13px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {userNameLabel}
                  </span>
                  <span className="block text-[11px] text-[#5B5B61] dark:text-[#A1A1A6]">
                    {user?.role === "admin" ? "Admin" : user?.role === "interviewer" ? "Interviewer" : "Candidate"}
                  </span>
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#6E6E73] transition-transform duration-150 dark:text-[#A1A1A6] ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {menuOpen && (
                <div
                  className="animate-apple-modal absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-black/[0.09] bg-white/95 p-1.5 shadow-[0_16px_40px_-8px_rgba(0,0,0,0.18)] backdrop-blur-2xl dark:border-white/[0.12] dark:bg-[#1C1C1E]/95 dark:shadow-[0_20px_50px_-8px_rgba(0,0,0,0.6)]"
                  role="menu"
                >
                  <div className="border-b border-black/[0.06] px-3 py-2.5 dark:border-white/[0.08]">
                    <div className="truncate text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {userNameLabel}
                    </div>
                    <div className="truncate text-[12px] text-[#5B5B61] dark:text-[#A1A1A6]">
                      {user?.email}
                    </div>
                  </div>
                  <div className="py-1">
                    <Link
                      href="/profile"
                      onClick={() => setMenuOpen(false)}
                      className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#1D1D1F] transition-colors hover:bg-black/[0.05] dark:text-[#F5F5F7] dark:hover:bg-white/[0.08]"
                      role="menuitem"
                    >
                      <UserIcon className="h-4 w-4 text-[#6E6E73] dark:text-[#A1A1A6]" />
                      Account profile
                    </Link>
                    {user?.role === "admin" && (
                      <Link
                        href="/admin"
                        onClick={() => setMenuOpen(false)}
                        className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#1D1D1F] transition-colors hover:bg-black/[0.05] dark:text-[#F5F5F7] dark:hover:bg-white/[0.08]"
                        role="menuitem"
                      >
                        <ShieldAlert className="h-4 w-4 text-[#6E6E73] dark:text-[#A1A1A6]" />
                        Admin console
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        toggleTheme();
                      }}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-[13px] font-medium text-[#1D1D1F] transition-colors hover:bg-black/[0.05] dark:text-[#F5F5F7] dark:hover:bg-white/[0.08]"
                      role="menuitem"
                    >
                      <span>Appearance</span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#5B5B61] dark:text-[#A1A1A6]">
                        {theme === "light" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                        {theme === "light" ? "Light" : "Dark"}
                      </span>
                    </button>
                  </div>
                  <div className="border-t border-black/[0.06] pt-1 dark:border-white/[0.08]">
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        logout();
                      }}
                      className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#DC2626] transition-colors hover:bg-[#DC2626]/[0.08] dark:text-[#FF453A] dark:hover:bg-[#FF453A]/[0.14]"
                      role="menuitem"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1220px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
