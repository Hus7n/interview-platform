"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarPlus,
  Search,
  User as UserIcon,
  Video,
  X,
} from "lucide-react";

export default function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Enter") {
        const q = query.trim();
        if (q) {
          router.push(`/search?q=${encodeURIComponent(q)}`);
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, query, router]);

  if (!open) return null;

  const q = query.trim().toLowerCase();

  const actions = [
    {
      label: "Schedule new interview",
      href: "/schedule",
      icon: CalendarPlus,
      tone: "text-[#0071E3] dark:text-[#0A84FF]",
    },
    {
      label: "View all interview rooms",
      href: "/interviews",
      icon: Video,
      tone: "text-[#5B5B61] dark:text-[#A1A1A6]",
    },
    {
      label: "Open account profile & documents",
      href: "/profile",
      icon: UserIcon,
      tone: "text-[#5B5B61] dark:text-[#A1A1A6]",
    },
  ].filter((a) => !q || a.label.toLowerCase().includes(q));

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/35 px-4 pt-[12vh] backdrop-blur-sm dark:bg-black/60"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Workspace search"
    >
      <div
        className="animate-apple-modal w-full max-w-xl overflow-hidden rounded-2xl border border-black/[0.1] bg-white/95 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.28)] backdrop-blur-2xl dark:border-white/[0.14] dark:bg-[#1C1C1E]/95"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-black/[0.08] px-4 py-3.5 dark:border-white/[0.1]">
          <Search className="h-4 w-4 shrink-0 text-[#6E6E73] dark:text-[#A1A1A6]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search interviews, candidates, or actions…"
            className="w-full bg-transparent text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none dark:text-[#F5F5F7] dark:placeholder:text-[#8E8E93]"
          />
          <button
            onClick={onClose}
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#6E6E73] transition-colors hover:bg-black/[0.06] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:bg-white/[0.08] dark:hover:text-[#F5F5F7]"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {actions.length > 0 && (
            <div className="mb-2">
              <div className="px-3 py-1.5 text-[11px] font-medium text-[#6E6E73] dark:text-[#8E8E93]">
                Quick Actions
              </div>
              {actions.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.href}
                    onClick={() => {
                      router.push(action.href);
                      onClose();
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-[14px] text-[#1D1D1F] transition-colors hover:bg-black/[0.04] dark:text-[#F5F5F7] dark:hover:bg-white/[0.06]"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className={`h-4 w-4 ${action.tone}`} />
                      {action.label}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#86868B]" />
                  </button>
                );
              })}
            </div>
          )}

          {q && (
            <button
              onClick={() => {
                router.push(`/search?q=${encodeURIComponent(query.trim())}`);
                onClose();
              }}
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] text-[#1D1D1F] transition-colors hover:bg-black/[0.04] dark:text-[#F5F5F7] dark:hover:bg-white/[0.06]"
            >
              <Search className="h-4 w-4 text-[#6E6E73] dark:text-[#A1A1A6]" />
              Search for “{query.trim()}”
              <ArrowRight className="ml-auto h-3.5 w-3.5 text-[#86868B]" />
            </button>
          )}

          {!q && (
            <div className="px-3 py-1.5 text-[11px] font-medium text-[#6E6E73] dark:text-[#8E8E93]">
              Tip: type a name or interview title and press Enter
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-black/[0.06] bg-[#F5F5F7]/70 px-4 py-2 text-[11px] text-[#6E6E73] dark:border-white/[0.08] dark:bg-black/30 dark:text-[#8E8E93]">
          <span>Press Enter to select, Esc to close</span>
          <span className="font-mono">⌘K</span>
        </div>
      </div>
    </div>
  );
}
