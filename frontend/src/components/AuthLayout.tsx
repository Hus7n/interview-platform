"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

export default function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-canvas px-4 py-12 text-ink">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-md"
      >
        <Link
          href="/"
          className="mx-auto mb-8 flex w-fit items-center gap-2.5 font-display text-lg font-semibold tracking-[-0.02em] text-ink"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-white shadow-[0_6px_18px_rgba(0,113,227,0.28)]">
            <Code2 className="h-5 w-5" />
          </span>
          InterviewOS
        </Link>

        <div className="card p-7 shadow-soft-md sm:p-8">
          <p className="eyebrow mb-3">InterviewOS</p>
          <h1 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[28px]">
            {title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>

        <p className="mt-6 text-center text-xs text-ink-tertiary">
          Secure sessions · Role-based access · Built for technical interviews
        </p>
      </motion.div>
    </main>
  );
}
