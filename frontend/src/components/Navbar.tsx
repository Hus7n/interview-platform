"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, LogIn, Moon, Sun } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "./ThemeProvider";
import { BrandMark } from "./ui";

export default function Navbar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const isAppRoute =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/interviews") ||
    pathname.startsWith("/schedule") ||
    pathname.startsWith("/notifications") ||
    pathname.startsWith("/search") ||
    pathname.startsWith("/profile") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/feedback") ||
    pathname.startsWith("/interview/");

  if (isAppRoute) return null;

  const nav = [
    { href: "/", label: "Overview" },
    { href: "/#features", label: "Features" },
    { href: "/#platform", label: "Platform" },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-8 border-b border-black/[0.07] bg-[#F5F5F7]/80 px-5 backdrop-blur-xl sm:px-8 lg:px-12 dark:border-white/[0.09] dark:bg-[#000000]/78">
      <Link
        href="/"
        className="flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap"
      >
        <BrandMark size="md" />
        <span className="text-[16px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
          InterviewOS
        </span>
      </Link>

      <nav
        className="hidden items-center gap-8 text-[14px] font-medium text-[#5B5B61] md:flex dark:text-[#A1A1A6]"
        aria-label="Landing navigation"
      >
        {nav.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="whitespace-nowrap transition-colors hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]"
          >
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="flex shrink-0 items-center gap-2.5">
        {user ? (
          <Link
            href="/dashboard"
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 text-[14px] font-medium text-[#1D1D1F] transition-colors hover:bg-black/[0.05] dark:text-[#F5F5F7] dark:hover:bg-white/[0.08]"
          >
            Dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <Link
            href="/login"
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 text-[14px] font-medium text-[#1D1D1F] transition-colors hover:bg-black/[0.05] dark:text-[#F5F5F7] dark:hover:bg-white/[0.08]"
          >
            <LogIn className="h-4 w-4 text-[#5B5B61] dark:text-[#A1A1A6]" />
            Sign in
          </Link>
        )}
        <button
          onClick={toggleTheme}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-black/[0.09] bg-white text-[#424245] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-150 hover:bg-[#F2F2F7] active:scale-[0.95] dark:border-white/[0.12] dark:bg-[#1C1C1E] dark:text-[#F5F5F7] dark:hover:bg-[#2C2C2E]"
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
