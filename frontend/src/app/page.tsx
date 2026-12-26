"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  CalendarPlus,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  PenTool,
  Play,
  Video,
} from "lucide-react";
import { BrandMark } from "@/components/ui";

/* Anchor equivalents of the reference PrimaryButton / SecondaryButton.
   Next links keep real navigation while preserving the exact button classes. */
function PrimaryLink({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0071E3] px-4 py-2.5 text-[14px] font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#0066CC] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] ${className}`}
    >
      {children}
    </Link>
  );
}

function SecondaryLink({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-black/[0.1] bg-white px-4 py-2.5 text-[14px] font-medium text-[#1D1D1F] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F2F2F7] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 dark:border-white/[0.12] dark:bg-[#2C2C2E] dark:text-[#F5F5F7] dark:hover:bg-[#3A3A3C] ${className}`}
    >
      {children}
    </Link>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] transition-colors duration-200 dark:bg-[#000000] dark:text-[#F5F5F7]">
      {/* Hero Section */}
      <section className="relative mx-auto flex max-w-[1120px] flex-col items-center px-5 pb-16 pt-20 text-center sm:px-8 sm:pt-28 lg:pb-24 lg:pt-32">
        <div className="animate-apple-in inline-flex items-center gap-2 text-[13px] text-[#5B5B61] dark:text-[#A1A1A6]">
          <span className="font-semibold text-[#0066CC] dark:text-[#409CFF]">New</span>
          <span aria-hidden="true">·</span>
          <span>The calm workspace for technical interviews</span>
        </div>

        <h1 className="animate-apple-in mt-6 max-w-3xl text-balance text-[clamp(2.65rem,6vw,4.75rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7]">
          Interviews that feel
          <span className="block text-[#0071E3] dark:text-[#0A84FF]">
            clear and human.
          </span>
        </h1>

        <p className="animate-apple-in mt-6 max-w-2xl text-[17px] leading-[1.6] text-[#5B5B61] sm:text-[18px] dark:text-[#A1A1A6]">
          InterviewOS brings live video, a collaborative code editor, whiteboard, and
          structured scorecards into one focused room. So teams can evaluate fairly —
          and candidates can do their best work.
        </p>

        <div className="animate-apple-in mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <PrimaryLink href="/register" className="h-12 px-7 text-[15px]">
            Start for free
            <ArrowRight className="h-4 w-4" />
          </PrimaryLink>
          <SecondaryLink href="/login" className="h-12 px-6 text-[15px]">
            <Play className="h-4 w-4 text-[#0071E3] dark:text-[#0A84FF]" />
            Sign in
          </SecondaryLink>
        </div>

        <div className="animate-apple-in mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-[13px] font-medium text-[#5B5B61] dark:text-[#A1A1A6]">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[#15803D] dark:text-[#30D158]" />
            Live video rooms
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[#15803D] dark:text-[#30D158]" />
            Real-time code editor
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[#15803D] dark:text-[#30D158]" />
            Structured feedback
          </span>
        </div>
      </section>

      {/* Product Preview Showcase (#overview) */}
      <section
        id="overview"
        className="mx-auto max-w-[1120px] scroll-mt-20 px-5 pb-20 sm:px-8 lg:pb-28"
      >
        <div className="apple-card-elevated overflow-hidden rounded-[26px]">
          {/* macOS-inspired window chrome */}
          <div className="flex h-12 items-center justify-between border-b border-black/[0.07] bg-[#FBFBFD] px-5 dark:border-white/[0.09] dark:bg-[#141416]">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-black/[0.12] dark:bg-white/[0.16]" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/[0.12] dark:bg-white/[0.16]" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/[0.12] dark:bg-white/[0.16]" />
            </div>
            <div className="hidden items-center gap-2 font-mono text-[12px] text-[#6E6E73] sm:flex dark:text-[#8E8E93]">
              <span>Senior Full Stack Round</span>
              <span aria-hidden="true">·</span>
              <span>JavaScript</span>
            </div>
            <Link
              href="/dashboard"
              className="cursor-pointer text-[12px] font-medium text-[#0066CC] hover:underline dark:text-[#409CFF]"
            >
              Open workspace →
            </Link>
          </div>

          {/* Mini Workspace Preview Grid */}
          <div className="grid grid-cols-1 divide-y divide-black/[0.07] bg-white lg:grid-cols-[220px_minmax(0,1fr)_270px] lg:divide-x lg:divide-y-0 dark:divide-white/[0.09] dark:bg-[#111113]">
            {/* Left preview rail */}
            <div className="space-y-4 p-5">
              <div className="text-[11px] font-semibold text-[#6E6E73] dark:text-[#8E8E93]">
                Participants · 2
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1D1D1F] text-[11px] font-semibold text-white dark:bg-[#2C2C2E]">
                    AM
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                      Alex Morgan
                    </div>
                    <div className="text-[11px] text-[#6E6E73] dark:text-[#8E8E93]">
                      Interviewer
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0071E3] text-[11px] font-semibold text-white dark:bg-[#0A84FF]">
                    JD
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                      John Doe
                    </div>
                    <div className="text-[11px] text-[#6E6E73] dark:text-[#8E8E93]">
                      Candidate
                    </div>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <div className="flex aspect-[16/10] items-center justify-center rounded-xl border border-black/[0.08] bg-[#F5F5F7] text-[11px] font-medium text-[#6E6E73] dark:border-white/[0.1] dark:bg-[#1C1C1E] dark:text-[#A1A1A6]">
                  <Video className="mr-1.5 h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF]" />
                  Camera ready
                </div>
              </div>
            </div>

            {/* Center code preview */}
            <div className="flex flex-col">
              <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#FAFAFC] px-5 py-2.5 text-[12px] dark:border-white/[0.08] dark:bg-[#141416]">
                <span className="font-mono text-[#5B5B61] dark:text-[#A1A1A6]">
                  solution.js
                </span>
                <span className="font-medium text-[#15803D] dark:text-[#30D158]">
                  2 of 2 tests passed
                </span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.7] text-[#1D1D1F] dark:text-[#F5F5F7]">
                <code>{`function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}`}</code>
              </pre>
              <div className="mt-auto border-t border-black/[0.06] bg-[#FBFBFD] px-5 py-2.5 font-mono text-[12px] text-[#5B5B61] dark:border-white/[0.08] dark:bg-[#141416] dark:text-[#A1A1A6]">
                Output: [0, 1] · Completed in 1ms
              </div>
            </div>

            {/* Right scorecard snippet */}
            <div className="flex flex-col justify-between space-y-5 p-5">
              <div className="space-y-3">
                <div className="text-[11px] font-semibold text-[#6E6E73] dark:text-[#8E8E93]">
                  Evaluation Preview
                </div>
                <div className="space-y-2.5 text-[13px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#5B5B61] dark:text-[#A1A1A6]">Technical</span>
                    <span className="font-mono font-semibold tabular-nums text-[#1D1D1F] dark:text-[#F5F5F7]">
                      5.0 / 5
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#5B5B61] dark:text-[#A1A1A6]">Communication</span>
                    <span className="font-mono font-semibold tabular-nums text-[#1D1D1F] dark:text-[#F5F5F7]">
                      4.0 / 5
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#5B5B61] dark:text-[#A1A1A6]">Problem Solving</span>
                    <span className="font-mono font-semibold tabular-nums text-[#1D1D1F] dark:text-[#F5F5F7]">
                      5.0 / 5
                    </span>
                  </div>
                </div>
              </div>
              <div className="border-t border-black/[0.07] pt-4 dark:border-white/[0.08]">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-[#5B5B61] dark:text-[#A1A1A6]">Recommendation</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#15803D] dark:text-[#30D158]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Hire
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Features Section (#features) */}
      <section
        id="features"
        className="mx-auto max-w-[1120px] scroll-mt-20 px-5 pb-20 sm:px-8 lg:pb-28"
      >
        <div className="max-w-xl">
          <p className="text-[13px] font-medium text-[#0066CC] dark:text-[#409CFF]">
            Features
          </p>
          <h2 className="mt-2 text-balance text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#1D1D1F] sm:text-[36px] dark:text-[#F5F5F7]">
            Every tool a calm interview needs. Nothing it does not.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <article className="apple-card flex flex-col justify-between rounded-2xl p-7 md:col-span-2">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0071E3]/[0.10] text-[#0066CC] dark:bg-[#0A84FF]/[0.16] dark:text-[#409CFF]">
                <Code2 className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                01. Collaborative code editor with live execution
              </h3>
              <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-[#5B5B61] dark:text-[#A1A1A6]">
                Write, run, and verify JavaScript directly inside the browser with a clean
                console and structured test cases. Switch seamlessly across TypeScript,
                Python, Go, Java, C++, and SQL templates.
              </p>
            </div>
          </article>

          <article className="apple-card flex flex-col justify-between rounded-2xl p-7">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0071E3]/[0.10] text-[#0066CC] dark:bg-[#0A84FF]/[0.16] dark:text-[#409CFF]">
                <PenTool className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                02. Shared whiteboard
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#5B5B61] dark:text-[#A1A1A6]">
                Sketch system architectures, queues, and trees right beside the editor with
                pen, eraser, color, and undo controls.
              </p>
            </div>
          </article>

          <article className="apple-card flex flex-col justify-between rounded-2xl p-7">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#16A34A]/[0.10] text-[#15803D] dark:bg-[#30D158]/[0.16] dark:text-[#30D158]">
                <ClipboardCheck className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                03. Calibrated scorecards
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#5B5B61] dark:text-[#A1A1A6]">
                Rate technical depth, communication, and problem solving on a consistent
                rubric with clear Hire or No Hire recommendations.
              </p>
            </div>
          </article>

          <article className="apple-card flex flex-col justify-between rounded-2xl p-7 md:col-span-2">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-black/[0.06] text-[#1D1D1F] dark:bg-white/[0.10] dark:text-[#F5F5F7]">
                <CalendarPlus className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                04. Effortless scheduling & invitations
              </h3>
              <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-[#5B5B61] dark:text-[#A1A1A6]">
                Pick a date, duration, and starter code once. Invite candidates and
                interviewers from the workspace directory, share a direct room link, and
                keep every round organized in one calm dashboard.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Platform Section (#platform, with #workspace anchor for the public nav) */}
      <section
        id="platform"
        className="border-t border-black/[0.07] bg-white/60 dark:border-white/[0.08] dark:bg-[#141416]/60"
      >
        <span id="workspace" aria-hidden="true" className="block scroll-mt-20" />
        <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-8 px-5 py-20 text-center sm:px-8 lg:py-24">
          <div className="max-w-2xl space-y-3">
            <p className="text-[13px] font-medium text-[#0066CC] dark:text-[#409CFF]">
              Platform
            </p>
            <h2 className="text-balance text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#1D1D1F] sm:text-[38px] dark:text-[#F5F5F7]">
              Ready for your next technical round.
            </h2>
            <p className="text-[16px] leading-relaxed text-[#5B5B61] dark:text-[#A1A1A6]">
              Designed with balanced contrast in both light and dark modes, keyboard-first
              navigation, and crisp typography so every participant stays focused.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <PrimaryLink href="/register" className="h-12 px-7 text-[15px]">
              Start for free
              <ArrowRight className="h-4 w-4" />
            </PrimaryLink>
            <SecondaryLink href="/dashboard" className="h-12 px-6 text-[15px]">
              Explore workspace
            </SecondaryLink>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-black/[0.07] bg-[#F5F5F7] dark:border-white/[0.08] dark:bg-[#000000]">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-4 px-5 py-8 text-[13px] text-[#5B5B61] sm:flex-row sm:px-8 dark:text-[#A1A1A6]">
          <Link
            href="/"
            className="flex items-center gap-2 font-medium text-[#1D1D1F] dark:text-[#F5F5F7]"
          >
            <BrandMark size="sm" />
            <span>InterviewOS</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/#overview"
              className="cursor-pointer hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]"
            >
              Overview
            </Link>
            <Link
              href="/#features"
              className="cursor-pointer hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]"
            >
              Features
            </Link>
            <Link
              href="/#platform"
              className="cursor-pointer hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]"
            >
              Platform
            </Link>
            <Link
              href="/login"
              className="cursor-pointer hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]"
            >
              Sign in
            </Link>
          </div>
          <p className="text-[12px] text-[#6E6E73] dark:text-[#8E8E93]">
            © {new Date().getFullYear()} InterviewOS
          </p>
        </div>
      </footer>
    </div>
  );
}
