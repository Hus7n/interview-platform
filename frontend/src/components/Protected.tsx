"use client";

import { useAuth } from "@/hooks/useAuth";
import type { Role } from "@/lib/type";
import { BrandMark } from "./ui";

export default function Protected({
  children,
  roles,
}: {
  children: React.ReactNode;
  roles?: Role[];
}) {
  const { user, loading } = useAuth(true, roles);

  if (loading || !user) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#F5F5F7] px-6 text-[#1D1D1F] transition-colors duration-200 dark:bg-[#000000] dark:text-[#F5F5F7]">
        <div className="animate-apple-in flex flex-col items-center gap-4 text-center">
          <BrandMark size="lg" />
          <div>
            <p className="text-[14px] font-semibold tracking-[-0.01em]">
              Authenticating workspace
            </p>
            <p className="mt-1 text-[13px] text-[#5B5B61] dark:text-[#A1A1A6]">
              Preparing your secure session…
            </p>
          </div>
          <span className="h-px w-40 overflow-hidden bg-black/[0.08] dark:bg-white/[0.12]">
            <span className="animate-apple-in block h-full w-full bg-[#0071E3] dark:bg-[#0A84FF]" />
          </span>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
