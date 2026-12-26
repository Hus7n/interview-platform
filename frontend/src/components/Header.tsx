"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, User as UserIcon, LogOut, ChevronDown, Code2, ShieldAlert, Search } from "lucide-react";

export default function Header() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (user) {
      api<{ data: { unreadCount: number } }>("/api/notifications/unread-count")
        .then((r) => setUnread(r.data.unreadCount))
        .catch(() => {});
    }
  }, [user]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        router.push("/search");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <header className="surface-glass sticky top-0 z-30 border-b border-line">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 lg:hidden">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white shadow-[0_6px_18px_rgba(0,113,227,0.25)]">
            <Code2 className="h-[18px] w-[18px]" />
          </span>
          <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">
            InterviewOS
          </span>
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <span className="text-sm text-ink-tertiary">
            Workspace <span className="mx-1.5 text-ink-tertiary/50">/</span>
            <span className="text-ink-secondary">Technical interviews</span>
          </span>
          <Link
            href="/search"
            className="flex items-center gap-2 rounded-xl border border-line bg-surface/70 px-3 py-2 text-sm text-ink-tertiary shadow-soft transition-all duration-200 hover:border-line-strong hover:bg-surface hover:text-ink"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search workspace...</span>
            <kbd className="kbd ml-2">⌘K</kbd>
          </Link>
        </div>

        <div className="relative flex items-center gap-2 sm:gap-3">
          <Link
            href="/notifications"
            className="relative grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-ink-secondary shadow-soft transition-all duration-200 hover:border-line-strong hover:bg-surface-muted hover:text-ink"
            title="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unread > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 font-mono text-[10px] font-semibold text-white shadow-glow">
                {unread > 99 ? "99+" : unread}
              </span>
            )}
          </Link>

          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2.5 rounded-xl border border-line bg-surface px-2.5 py-1.5 shadow-soft transition-all duration-200 hover:border-line-strong hover:bg-surface-muted"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-xs font-semibold text-white">
                {(user?.displayName || "U").slice(0, 1).toUpperCase()}
              </span>
              <div className="hidden text-left sm:block">
                <span className="block text-sm font-medium text-ink">
                  {user?.displayName || "User"}
                </span>
                <span className="block font-mono text-[10px] capitalize text-ink-tertiary">
                  {user?.role || "candidate"}
                </span>
              </div>
              <ChevronDown className={`h-4 w-4 text-ink-tertiary transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 top-14 z-50 w-56 overflow-hidden rounded-2xl border border-line bg-surface-elevated/95 p-1.5 shadow-soft-lg backdrop-blur-xl"
                >
                  <div className="mb-1 border-b border-line px-3 py-2.5">
                    <p className="text-sm font-medium text-ink">{user?.displayName}</p>
                    <p className="truncate text-xs text-ink-tertiary">{user?.email}</p>
                  </div>
                  <Link
                    href="/profile"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink"
                  >
                    <UserIcon className="h-4 w-4 text-ink-tertiary" />
                    Account profile
                  </Link>
                  {user?.role === "admin" && (
                    <Link
                      href="/admin"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink"
                    >
                      <ShieldAlert className="h-4 w-4 text-ink-tertiary" />
                      Admin console
                    </Link>
                  )}
                  <button
                    onClick={() => { setOpen(false); logout(); }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm text-danger transition-colors hover:bg-danger-soft"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
